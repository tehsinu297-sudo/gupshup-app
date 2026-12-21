-- GupShup v112: Post screen options ke asal columns
-- Supabase Dashboard -> SQL Editor mein chalao (ek dafa)
-- Jab tak ye nahi chalta, app ye maloomat caption mein chhupa kar bhejti
-- hai aur waisay hi parh leti hai, is liye options abhi bhi asal kaam
-- karte hain. Ye SQL chalne ke baad maloomat in columns mein jayegi.
alter table public.videos add column if not exists location text;
alter table public.videos add column if not exists link_url text;
alter table public.videos add column if not exists language text;
alter table public.videos add column if not exists disclosure text;
alter table public.videos add column if not exists allow_reuse boolean default true;
alter table public.videos add column if not exists high_quality boolean default true;
alter table public.videos add column if not exists adult_only boolean default false;
