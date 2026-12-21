-- GupShup v110: Analytics tracking (ek dafa SQL Editor mein chalao)
-- Is ke baad roz ke video views, profile views aur watch time
-- server par save hona shuru ho jayenge. Us se pehle app inhein
-- 0 dikhati hai, fake number nahi.
create table if not exists public.video_view_events (
  id uuid primary key default gen_random_uuid(),
  video_id uuid references public.videos(id) on delete cascade,
  viewer_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now()
);
create table if not exists public.profile_views (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  viewer_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now()
);
create table if not exists public.video_watch_events (
  id uuid primary key default gen_random_uuid(),
  video_id uuid references public.videos(id) on delete cascade,
  viewer_id uuid references public.profiles(id) on delete cascade,
  seconds numeric default 0,
  created_at timestamptz default now()
);
alter table public.video_view_events enable row level security;
alter table public.profile_views enable row level security;
alter table public.video_watch_events enable row level security;

drop policy if exists p_vve_insert on public.video_view_events;
create policy p_vve_insert on public.video_view_events for insert to authenticated
  with check (viewer_id = auth.uid());
drop policy if exists p_vve_read on public.video_view_events;
create policy p_vve_read on public.video_view_events for select to authenticated
  using (exists (select 1 from public.videos v
    where v.id = video_id and v.user_id = auth.uid()));

drop policy if exists p_pv_insert on public.profile_views;
create policy p_pv_insert on public.profile_views for insert to authenticated
  with check (viewer_id = auth.uid() and profile_id <> auth.uid());
drop policy if exists p_pv_read on public.profile_views;
create policy p_pv_read on public.profile_views for select to authenticated
  using (profile_id = auth.uid());

drop policy if exists p_vwe_insert on public.video_watch_events;
create policy p_vwe_insert on public.video_watch_events for insert to authenticated
  with check (viewer_id = auth.uid());
drop policy if exists p_vwe_read on public.video_watch_events;
create policy p_vwe_read on public.video_watch_events for select to authenticated
  using (exists (select 1 from public.videos v
    where v.id = video_id and v.user_id = auth.uid()));
