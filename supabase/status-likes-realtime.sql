-- GupShup v39: status like realtime (toast + ❤️ badge foran aaye)
-- Supabase Dashboard -> SQL Editor mein chalao (ek dafa)
do $$
begin
  if not exists(select 1 from pg_publication_tables
                where pubname='supabase_realtime' and schemaname='public' and tablename='status_likes') then
    alter publication supabase_realtime add table public.status_likes;
  end if;
  if not exists(select 1 from pg_publication_tables
                where pubname='supabase_realtime' and schemaname='public' and tablename='status_views') then
    alter publication supabase_realtime add table public.status_views;
  end if;
end $$;
-- DELETE par bhi purani row mile (like hatne par badge ghate)
alter table public.status_likes replica identity full;
