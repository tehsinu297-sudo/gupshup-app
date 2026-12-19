-- GupShup v75: TikTok jaisi following-list privacy
-- Supabase Dashboard -> SQL Editor mein chalao (ek dafa)
-- 1) Jis ne Settings -> Privacy -> "Following list chhupao" ON kiya,
--    us ki following rows server se bhi kisi aur ko nahi milengi
--    (sirf woh khud aur jis ko follow kiya hai woh dekh sakta hai).
-- 2) follow_counts(): list chhupi ho tab bhi sahi ginti (count) milti hai.

create or replace function public.follow_counts(uid uuid)
returns table(following_count bigint, followers_count bigint)
language sql stable security definer set search_path = public as $$
  select
    (select count(*) from public.follows where follower_id = uid),
    (select count(*) from public.follows where following_id = uid);
$$;
revoke all on function public.follow_counts(uuid) from public;
grant execute on function public.follow_counts(uuid) to authenticated;

drop policy if exists p_follows_read on public.follows;
create policy p_follows_read on public.follows for select to authenticated using (
  follower_id = auth.uid()
  or following_id = auth.uid()
  or not coalesce(
       (select (p.settings -> 'privacy' ->> 'hideFollowing')::boolean
          from public.profiles p where p.id = follower_id),
       false)
);
