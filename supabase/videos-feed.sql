-- GupShup v48: Videos tab (TikTok style feed)
-- Supabase Dashboard -> SQL Editor mein chalao (ek dafa)
create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  video_url text not null,
  caption text default '',
  hashtags text default '',
  audience text default 'everyone' check (audience in ('everyone','friends','onlyme')),
  comments_on boolean default true,
  duration int default 0,
  created_at timestamptz default now()
);
create table if not exists public.video_likes (
  video_id uuid references public.videos(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (video_id, user_id)
);
create table if not exists public.video_comments (
  id uuid primary key default gen_random_uuid(),
  video_id uuid references public.videos(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 300),
  created_at timestamptz default now()
);
create table if not exists public.follows (
  follower_id uuid references public.profiles(id) on delete cascade,
  following_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);
alter table public.videos enable row level security;
alter table public.video_likes enable row level security;
alter table public.video_comments enable row level security;
alter table public.follows enable row level security;

drop policy if exists p_videos_read on public.videos;
create policy p_videos_read on public.videos for select to authenticated using (
  audience = 'everyone' or user_id = auth.uid()
  or (audience = 'friends' and public.are_friends(auth.uid(), user_id))
  or public.is_admin());
drop policy if exists p_videos_insert on public.videos;
create policy p_videos_insert on public.videos for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists p_videos_delete on public.videos;
create policy p_videos_delete on public.videos for delete to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists p_vlike_read on public.video_likes;
create policy p_vlike_read on public.video_likes for select to authenticated using (true);
drop policy if exists p_vlike_insert on public.video_likes;
create policy p_vlike_insert on public.video_likes for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists p_vlike_delete on public.video_likes;
create policy p_vlike_delete on public.video_likes for delete to authenticated
  using (user_id = auth.uid());

drop policy if exists p_vcomment_read on public.video_comments;
create policy p_vcomment_read on public.video_comments for select to authenticated using (true);
drop policy if exists p_vcomment_insert on public.video_comments;
create policy p_vcomment_insert on public.video_comments for insert to authenticated
  with check (user_id = auth.uid()
    and exists (select 1 from public.videos v where v.id = video_id and v.comments_on));
drop policy if exists p_vcomment_delete on public.video_comments;
create policy p_vcomment_delete on public.video_comments for delete to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists p_follows_read on public.follows;
create policy p_follows_read on public.follows for select to authenticated using (true);
drop policy if exists p_follows_insert on public.follows;
create policy p_follows_insert on public.follows for insert to authenticated
  with check (follower_id = auth.uid());
drop policy if exists p_follows_delete on public.follows;
create policy p_follows_delete on public.follows for delete to authenticated
  using (follower_id = auth.uid());

do $$ declare t text; begin
  foreach t in array array['videos','video_likes','video_comments','follows'] loop
    if not exists (select 1 from pg_publication_tables
      where pubname='supabase_realtime' and schemaname='public' and tablename=t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
