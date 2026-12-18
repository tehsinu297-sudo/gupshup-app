-- GupShup v50: cover + duet/stitch + tagged (ek dafa SQL Editor mein chalao)
alter table public.videos add column if not exists cover_url text;
alter table public.videos add column if not exists allow_duet boolean default true;
alter table public.videos add column if not exists allow_stitch boolean default true;
alter table public.videos add column if not exists tagged text default '';
