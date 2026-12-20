-- GupShup v88: video Save (bookmark), Repost aur Share count
-- Supabase Dashboard -> SQL Editor mein poora paste karke Run karo (ek dafa)
create table if not exists public.video_saves (
  video_id uuid references public.videos(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (video_id, user_id)
);
create table if not exists public.video_reposts (
  video_id uuid references public.videos(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (video_id, user_id)
);
create table if not exists public.video_shares (
  id uuid primary key default gen_random_uuid(),
  video_id uuid references public.videos(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now()
);
alter table public.video_saves enable row level security;
alter table public.video_reposts enable row level security;
alter table public.video_shares enable row level security;

drop policy if exists p_vsave_read on public.video_saves;
create policy p_vsave_read on public.video_saves for select to authenticated using (true);
drop policy if exists p_vsave_insert on public.video_saves;
create policy p_vsave_insert on public.video_saves for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists p_vsave_delete on public.video_saves;
create policy p_vsave_delete on public.video_saves for delete to authenticated
  using (user_id = auth.uid());

drop policy if exists p_vrepost_read on public.video_reposts;
create policy p_vrepost_read on public.video_reposts for select to authenticated using (true);
drop policy if exists p_vrepost_insert on public.video_reposts;
create policy p_vrepost_insert on public.video_reposts for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists p_vrepost_delete on public.video_reposts;
create policy p_vrepost_delete on public.video_reposts for delete to authenticated
  using (user_id = auth.uid());

drop policy if exists p_vshare_read on public.video_shares;
create policy p_vshare_read on public.video_shares for select to authenticated using (true);
drop policy if exists p_vshare_insert on public.video_shares;
create policy p_vshare_insert on public.video_shares for insert to authenticated
  with check (user_id = auth.uid());

do $$ declare t text; begin
  foreach t in array array['video_saves','video_reposts','video_shares'] loop
    if not exists (select 1 from pg_publication_tables
      where pubname='supabase_realtime' and schemaname='public' and tablename=t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
