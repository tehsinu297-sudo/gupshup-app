-- GupShup v43: friend request + status like notification
-- SQL Editor mein Run karo (realtime ke liye; webhooks dashboard se bante hain,
-- tareeqa: supabase/PUSH-REQUESTS-LIKES-SETUP.md)
do $$
declare t text;
begin
  foreach t in array array['friendships','status_likes','status_views']
  loop
    if not exists(select 1 from pg_publication_tables
                  where pubname='supabase_realtime'
                    and schemaname='public' and tablename=t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
