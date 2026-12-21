-- GupShup v106 security fix
-- Supabase Dashboard -> SQL Editor mein poora paste karke Run karo (ek dafa).
-- Ye file abhi chalayi NAHI gayi hai (Supabase login blocked tha).
-- Is ke baghair app chalti rahegi, lekin neeche wali server-side hifazat on nahi hogi.

alter table public.rooms add column if not exists description text default '';
alter table public.rooms add column if not exists photo_url text;
alter table public.rooms add column if not exists pinned text;

-- 1) Status audience server par bhi laagu ho (sirf app mein nahi)
create or replace function public.can_see_status(owner uuid, viewer uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select owner = viewer
    or public.is_admin()
    or (
      not exists (select 1 from public.blocks b
                  where (b.blocker = owner and b.blocked = viewer)
                     or (b.blocker = viewer and b.blocked = owner))
      and case coalesce(
            (select p.settings #>> '{privacy,statusAudience}' from public.profiles p where p.id = owner),
            case when (select p.settings #>> '{privacy,status}' from public.profiles p where p.id = owner) = 'koi'
                 then 'koi' else 'sab' end)
        when 'koi' then false
        when 'dost' then public.are_friends(viewer, owner)
        when 'exclude' then not exists (
          select 1 from public.profiles p
          where p.id = owner
            and coalesce(p.settings #> '{privacy,statusExclude}', '[]'::jsonb) ? viewer::text)
        when 'only' then exists (
          select 1 from public.profiles p
          where p.id = owner
            and coalesce(p.settings #> '{privacy,statusOnly}', '[]'::jsonb) ? viewer::text)
        else true
      end
    )
$$;

drop policy if exists p_status_read on public.statuses;
create policy p_status_read on public.statuses
  for select to authenticated
  using (public.can_see_status(user_id, auth.uid()));

drop policy if exists p_status_delete on public.statuses;
create policy p_status_delete on public.statuses
  for delete to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- 2) Video dekh sakne wala hi us ke likes/comments/saves/reposts/shares dekhe
create or replace function public.can_see_video(vid uuid, viewer uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.videos v
    where v.id = vid
      and (v.audience = 'everyone' or v.user_id = viewer
           or (v.audience = 'friends' and public.are_friends(viewer, v.user_id))
           or public.is_admin())
      and not exists (select 1 from public.blocks b
                      where (b.blocker = v.user_id and b.blocked = viewer)
                         or (b.blocker = viewer and b.blocked = v.user_id))
  )
$$;

drop policy if exists p_vlike_read on public.video_likes;
create policy p_vlike_read on public.video_likes
  for select to authenticated using (public.can_see_video(video_id, auth.uid()));

drop policy if exists p_vcomment_read on public.video_comments;
create policy p_vcomment_read on public.video_comments
  for select to authenticated using (public.can_see_video(video_id, auth.uid()));

drop policy if exists p_vcomment_insert on public.video_comments;
create policy p_vcomment_insert on public.video_comments
  for insert to authenticated
  with check (user_id = auth.uid()
    and public.can_see_video(video_id, auth.uid())
    and exists (select 1 from public.videos v where v.id = video_id and v.comments_on));

do $$ begin
  if to_regclass('public.video_saves') is not null then
    execute 'drop policy if exists p_vsave_read on public.video_saves';
    execute 'create policy p_vsave_read on public.video_saves for select to authenticated using (user_id = auth.uid() or public.can_see_video(video_id, auth.uid()))';
  end if;
  if to_regclass('public.video_reposts') is not null then
    execute 'drop policy if exists p_vrepost_read on public.video_reposts';
    execute 'create policy p_vrepost_read on public.video_reposts for select to authenticated using (public.can_see_video(video_id, auth.uid()))';
  end if;
  if to_regclass('public.video_shares') is not null then
    execute 'drop policy if exists p_vshare_read on public.video_shares';
    execute 'create policy p_vshare_read on public.video_shares for select to authenticated using (public.can_see_video(video_id, auth.uid()))';
  end if;
  if to_regclass('public.video_comment_likes') is not null then
    execute 'drop policy if exists p_vclike_read on public.video_comment_likes';
    execute 'create policy p_vclike_read on public.video_comment_likes for select to authenticated using (exists (select 1 from public.video_comments c where c.id = comment_id and public.can_see_video(c.video_id, auth.uid())))';
  end if;
end $$;

-- 3) Views sirf wohi barha sakay jo video dekh sakta hai, apni video par nahi
create or replace function public.increment_video_views(vid uuid)
returns void language sql security definer set search_path = public as $$
  update public.videos
     set views = coalesce(views, 0) + 1
   where id = vid
     and user_id <> auth.uid()
     and public.can_see_video(vid, auth.uid());
$$;
grant execute on function public.increment_video_views(uuid) to authenticated;

-- 4) Group mein add: jis ki privacy 'koi' hai use koi add na kar sakay,
--    'dost' hai to sirf dost add kar sakay, khud ko zabardasti add na ho
drop policy if exists p_gm_insert on public.group_members;
create policy p_gm_insert on public.group_members
  for insert to authenticated
  with check (
    public.is_admin()
    or (
      exists (select 1 from public.groups g
              where g.id = group_id and g.owner = auth.uid())
      and coalesce((select p.settings #>> '{privacy,groups}'
                    from public.profiles p where p.id = user_id), 'dost') <> 'koi'
      and (
        coalesce((select p.settings #>> '{privacy,groups}'
                  from public.profiles p where p.id = user_id), 'dost') = 'sab'
        or user_id = auth.uid()
        or public.are_friends(auth.uid(), user_id)
      )
    )
  );

-- 5) Reports sirf Owner parhe/delete kare
drop policy if exists p_reports_read on public.reports;
create policy p_reports_read on public.reports
  for select to authenticated using (public.is_admin());

drop policy if exists p_reports_delete on public.reports;
create policy p_reports_delete on public.reports
  for delete to authenticated using (public.is_admin() or reporter = auth.uid());

-- 6) City room squatting band: naya city room sirf saaf naam ke saath bane,
--    tafseel/photo/pin sirf Owner lagaye
drop policy if exists p_rooms_insert on public.rooms;
create policy p_rooms_insert on public.rooms
  for insert to authenticated
  with check (
    public.is_admin()
    or (id like 'city:%'
        and title like '% Room'
        and coalesce(description, '') = ''
        and coalesce(photo_url, '') = '')
  );
