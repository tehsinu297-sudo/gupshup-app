-- GupShup v116: Activity notifications — server hissa
-- Ye SQL Supabase Dashboard -> SQL Editor mein chalana hai.
-- Is ke baghair app ke andar activity/banner/badge chalta hai
-- (realtime + backfill), lekin band-app push like/comment/follow par
-- nahi jayega. Push ke liye ye SQL + send-push deploy + webhooks
-- (neeche list) teeno chahiye.
--
-- 1) Realtime publication: ye tables app ko foran khabar dein
do $$ declare t text; begin
  foreach t in array array[
    'videos','video_likes','video_comments','video_comment_likes',
    'video_shares','video_saves','video_reposts','follows',
    'friendships','statuses','status_likes','status_views',
    'message_reactions','messages','group_messages','room_messages'
  ] loop
    if to_regclass('public.' || t) is not null
       and not exists (select 1 from pg_publication_tables
         where pubname='supabase_realtime'
           and schemaname='public' and tablename=t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;

-- 2) Database Webhooks (Dashboard -> Database -> Webhooks -> Create)
--    Har hook: Type = Supabase Edge Functions, Function = send-push,
--    Header: x-webhook-secret = (purana secret), Timeout default.
--    Pehle send-push ka naya code deploy karo (Verify JWT OFF).
--
--    Hook naam              Table                 Events
--    push-video-likes       video_likes           Insert
--    push-video-comments    video_comments        Insert
--    push-comment-likes     video_comment_likes   Insert
--    push-video-shares      video_shares          Insert
--    push-video-saves       video_saves           Insert
--    push-video-reposts     video_reposts         Insert
--    push-follows           follows               Insert
--    (purane: push-messages, push-group-messages,
--     push-friend-requests, push-friend-accepted, push-status-likes,
--     call_invites wala hook — waisay hi rehne do)
