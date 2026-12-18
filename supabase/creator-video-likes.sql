-- GupShup: lifetime video likes (monetize progress)
-- Masla: video 7 din baad delete hoti hai, us ke saath video_likes bhi
-- cascade se delete ho jate thay, is liye 10 lakh likes wali progress
-- peeche chali jati thi aur monetize kabhi poora nahi ho sakta tha.
-- Ye table har like ko owner ke naam par hamesha ke liye rakhti hai.
-- video_id par jaan boojh kar foreign key NAHI hai, taake video
-- delete/expire honay par like ka record na ude.
-- Unlike karne par record hat jata hai (video mojood ho tab hi).
create table if not exists public.creator_video_likes (
  video_id uuid not null,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  liker_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (video_id, liker_id)
);
create index if not exists creator_video_likes_owner_idx
  on public.creator_video_likes(owner_id);

alter table public.creator_video_likes enable row level security;
drop policy if exists p_creator_likes_read on public.creator_video_likes;
create policy p_creator_likes_read on public.creator_video_likes
  for select to authenticated using (true);
-- Direct insert/delete ki policy nahi: sirf neeche walay trigger likhenge.

create or replace function public.remember_video_like()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.creator_video_likes(video_id, owner_id, liker_id)
  select new.video_id, v.user_id, new.user_id
  from public.videos v where v.id = new.video_id
  on conflict (video_id, liker_id) do nothing;
  return new;
end $$;

create or replace function public.forget_video_like()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  -- Sirf asal unlike par hatao. Video delete/expire honay par cascade se
  -- ye trigger chalta hai lekin video row ja chuki hoti hai, is liye
  -- exists check false hoga aur lifetime record bach jayega.
  if exists (select 1 from public.videos v where v.id = old.video_id) then
    delete from public.creator_video_likes
    where video_id = old.video_id and liker_id = old.user_id;
  end if;
  return old;
end $$;

drop trigger if exists trg_remember_video_like on public.video_likes;
create trigger trg_remember_video_like
  after insert on public.video_likes
  for each row execute function public.remember_video_like();

drop trigger if exists trg_forget_video_like on public.video_likes;
create trigger trg_forget_video_like
  after delete on public.video_likes
  for each row execute function public.forget_video_like();

-- Pehle se mojood likes bhi lifetime count mein daal do
insert into public.creator_video_likes(video_id, owner_id, liker_id, created_at)
select vl.video_id, v.user_id, vl.user_id, vl.created_at
from public.video_likes vl
join public.videos v on v.id = vl.video_id
on conflict (video_id, liker_id) do nothing;
