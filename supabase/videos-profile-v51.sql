-- GupShup v51: creator profile views + comment reply/like (ek dafa SQL Editor mein chalao)
alter table public.videos add column if not exists views int default 0;
alter table public.video_comments add column if not exists parent_id uuid references public.video_comments(id) on delete cascade;
create table if not exists public.video_comment_likes (
  comment_id uuid references public.video_comments(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (comment_id, user_id)
);
alter table public.video_comment_likes enable row level security;
drop policy if exists p_vclike_read on public.video_comment_likes;
create policy p_vclike_read on public.video_comment_likes for select to authenticated using (true);
drop policy if exists p_vclike_insert on public.video_comment_likes;
create policy p_vclike_insert on public.video_comment_likes for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists p_vclike_delete on public.video_comment_likes;
create policy p_vclike_delete on public.video_comment_likes for delete to authenticated
  using (user_id = auth.uid());
create or replace function public.increment_video_views(vid uuid)
returns void language sql security definer set search_path = public as $$
  update public.videos set views = coalesce(views,0) + 1 where id = vid;
$$;
grant execute on function public.increment_video_views(uuid) to authenticated;
do $$ begin
  if not exists (select 1 from pg_publication_tables
    where pubname='supabase_realtime' and schemaname='public' and tablename='video_comment_likes') then
    execute 'alter publication supabase_realtime add table public.video_comment_likes';
  end if;
end $$;
