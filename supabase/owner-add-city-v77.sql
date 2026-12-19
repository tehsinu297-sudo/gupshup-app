-- GupShup v77: Owner kisi ko sheher room mein add kar sakay
-- (add karna = us banday ka sheher us room ke sheher par set karna)
-- Supabase Dashboard -> SQL Editor mein ye poora chala do.
-- is_admin guard trigger pehle se hai, koi khud ko admin nahi bana sakta.

drop policy if exists p_profiles_update_admin on public.profiles;
create policy p_profiles_update_admin on public.profiles
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());
