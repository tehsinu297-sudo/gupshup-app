// GupShup send-push — Supabase Edge Function (v90: push jaate hi delivered_at (2 tick); v87: Urgency high + topic, DP image; v85: notification mein sender ki DP (icon) jati hai, alfaaz saaf, emoji nahi)
// Database Webhooks isay bulate hain: messages/group_messages INSERT,
// friendships INSERT (friend request) + UPDATE (accept), status_likes INSERT.
// App band ho to bhi phone par notification bhejta hai (Web Push / VAPID).
// Rooms par push NAHI bhejte — wahan bohat message hote hain, spam ho jayega.
//
// Secrets (Supabase Dashboard → Edge Functions → Secrets):
//   VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT, WEBHOOK_SECRET
// SUPABASE_URL aur SUPABASE_SERVICE_ROLE_KEY Supabase khud deta hai.
import { createClient } from 'jsr:@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';

const APP_URL = 'https://tehsinu297-sudo.github.io/gupshup-app/';

function preview(body: string): string {
  let b = String(body || '');
  const rp = /^\[reply\][^|\n]+\|[^\n]*\n([\s\S]*)$/.exec(b);
  if (rp) b = rp[1];
  if (b.startsWith('[call]')) return b.includes('video') ? 'Video call' : 'Voice call';
  if (b.startsWith('[photo]')) return 'Photo sent';
  if (b.startsWith('[video]')) return 'Video sent';
  if (b.startsWith('[voice]')) return 'Voice message sent';
  if (b.startsWith('[sticker]')) return 'Sticker sent';
  return b.length > 90 ? b.slice(0, 90) + '…' : b;
}

Deno.serve(async (req) => {
  // Sirf apna webhook chal sake — secret header lazmi hai
  const secret = Deno.env.get('WEBHOOK_SECRET') || '';
  if (!secret || req.headers.get('x-webhook-secret') !== secret) {
    return new Response('unauthorized', { status: 401 });
  }
  let payload: any;
  try { payload = await req.json(); } catch { return new Response('bad json', { status: 400 }); }
  const table = payload.table;
  const rec = payload.record || {};
  const old = payload.old_record || {};
  const okTables = ['messages','group_messages','friendships','status_likes','call_invites','video_likes','video_comments','video_comment_likes','video_shares','video_saves','video_reposts','follows'];
  if (!okTables.includes(table)) return new Response('skip', { status: 200 });
  let ttl = 60 * 60 * 12;
  let recipientIds: string[] = [];
  let title = 'GupShup';
  let url = APP_URL;
  let tag = 'gupshup';
  let chat = '', group = '', open = '', conv = '', icon = '';
  let bodyText = '';
  const { data: senderEarly } = table === 'call_invites'
    ? await createClient(Deno.env.get('SUPABASE_URL')!,
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
        .from('profiles').select('name,photo_url').eq('id', rec.caller_id).maybeSingle()
    : { data: null };
  const senderNameEarly = senderEarly?.name || 'GupShup dost';
  if (table === 'call_invites') {
    recipientIds = [rec.callee_id].filter(Boolean);
    title = senderNameEarly;
    bodyText = rec.kind === 'video'
      ? 'Incoming video call'
      : 'Incoming voice call';
    if (senderEarly?.photo_url) icon = senderEarly.photo_url;
    chat = rec.caller_id;
    url = APP_URL + '?chat=' + rec.caller_id;
    tag = 'call-' + rec.id;
    ttl = 60; // call ki khabar sirf 1 minute kaam ki hai
  } else if (table === 'friendships') {
    const isReq = payload.type === 'INSERT' && rec.status === 'pending';
    const isAcc = payload.type === 'UPDATE' && old.status === 'pending' && rec.status === 'accepted';
    if (!isReq && !isAcc) return new Response('skip', { status: 200 });
  } else if (payload.type !== 'INSERT') return new Response('skip', { status: 200 });
  // Kis ne kiya (actor) — message bhejne wala / request karne wala / like karne wala
  const actorId = table === 'friendships'
    ? (payload.type === 'UPDATE' ? rec.addressee : rec.requester)
    : table === 'follows' ? rec.follower_id
    : ['status_likes','video_likes','video_comments','video_comment_likes','video_shares','video_saves','video_reposts'].includes(table) ? rec.user_id
    : table === 'call_invites' ? rec.caller_id : rec.sender;
  if (!actorId) return new Response('skip', { status: 200 });

  const sb = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );

  // Kis ko bhejna hai? (recipientIds/title/url/tag/chat/group/open/conv upar)

  const { data: sender } = await sb.from('profiles').select('name,photo_url,settings').eq('id', actorId).maybeSingle();
  const senderName = sender?.name || 'GupShup dost';
  if (!icon && sender?.photo_url) icon = sender.photo_url;

  if (table === 'friendships') {
    const accepted = payload.type === 'UPDATE';
    recipientIds = [accepted ? rec.requester : rec.addressee].filter(Boolean);
    title = senderName;
    bodyText = accepted
      ? 'Accepted your friend request'
      : 'Sent you a friend request';
    open = 'requests';
    url = APP_URL + '?requests=1';
    tag = 'friend-request-' + rec.id;
  } else if (table === 'status_likes') {
    const { data: st } = await sb.from('statuses').select('user_id').eq('id', rec.status_id).maybeSingle();
    if (!st?.user_id || st.user_id === actorId) return new Response('skip own like', { status: 200 });
    recipientIds = [st.user_id];
    title = senderName;
    bodyText = 'Liked your status';
    open = 'status';
    url = APP_URL + '?tab=status';
    tag = 'status-like-' + rec.status_id + '-' + actorId;
  } else if (['video_likes','video_comments','video_shares','video_saves','video_reposts'].includes(table)) {
    const { data: vid } = await sb.from('videos').select('user_id').eq('id', rec.video_id).maybeSingle();
    let target = vid?.user_id;
    let reply = false;
    if (table === 'video_comments' && rec.parent_id) {
      const { data: par } = await sb.from('video_comments').select('user_id').eq('id', rec.parent_id).maybeSingle();
      if (par?.user_id && par.user_id !== actorId) { target = par.user_id; reply = true; }
    }
    if (!target || target === actorId) return new Response('skip own', { status: 200 });
    recipientIds = [target];
    title = senderName;
    bodyText = table === 'video_likes' ? 'Liked your video'
      : table === 'video_comments' ? (reply ? 'Replied to your comment: ' : 'Commented on your video: ') + preview(rec.body)
      : table === 'video_shares' ? 'Shared your video'
      : table === 'video_saves' ? 'Saved your video'
      : 'Reposted your video';
    url = APP_URL + '?video=' + rec.video_id;
    tag = 'video-' + rec.video_id;
  } else if (table === 'video_comment_likes') {
    const { data: c } = await sb.from('video_comments').select('user_id,video_id').eq('id', rec.comment_id).maybeSingle();
    if (!c?.user_id || c.user_id === actorId) return new Response('skip own', { status: 200 });
    recipientIds = [c.user_id];
    title = senderName;
    bodyText = 'Liked your comment';
    url = APP_URL + '?video=' + c.video_id;
    tag = 'comment-like-' + rec.comment_id;
  } else if (table === 'follows') {
    if (!rec.following_id || rec.following_id === actorId) return new Response('skip own', { status: 200 });
    recipientIds = [rec.following_id];
    title = senderName;
    bodyText = 'Started following you';
    url = APP_URL + '?tab=videos';
    tag = 'follow-' + actorId;
  } else if (table === 'messages' && String(rec.body || '').startsWith('[call]')) {
    return new Response('skip call record', { status: 200 });
  } else if (table === 'messages') {
    const { data: members } = await sb.from('conversation_members')
      .select('user_id').eq('conversation_id', rec.conversation_id);
    recipientIds = (members || []).map((m: any) => m.user_id).filter((id: string) => id !== rec.sender);
    title = senderName;
    chat = rec.sender;
    conv = rec.conversation_id;
    url = APP_URL + '?chat=' + rec.sender;
    tag = 'chat-' + rec.conversation_id;
  } else if (table === 'group_messages') {
    const { data: members } = await sb.from('group_members')
      .select('user_id,muted').eq('group_id', rec.group_id);
    recipientIds = (members || [])
      .filter((m: any) => m.user_id !== rec.sender && !m.muted)
      .map((m: any) => m.user_id);
    const { data: g } = await sb.from('groups').select('name,icon').eq('id', rec.group_id).maybeSingle();
    title = g?.name || 'Group';
    bodyText = senderName + ': ' + preview(rec.body);
    if (g?.icon && /^https:\/\//.test(g.icon)) icon = g.icon;
    group = rec.group_id;
    url = APP_URL + '?group=' + rec.group_id;
    tag = 'group-' + rec.group_id;
  }
  if (!recipientIds.length) return new Response('no recipients', { status: 200 });

  // Jin logon ne sender ko block kiya hai, ya notification band ki hai — unhein nahi
  const [{ data: profs }, { data: blk }] = await Promise.all([
    sb.from('profiles').select('id,settings').in('id', recipientIds),
    sb.from('blocks').select('blocker').eq('blocked', actorId).in('blocker', recipientIds),
  ]);
  const blockedBy = new Set((blk || []).map((b: any) => b.blocker));
  const kind = table === 'call_invites' ? 'calls' : table === 'messages' ? 'messages'
    : table === 'group_messages' ? 'groups'
    : table === 'friendships' ? 'requests'
    : table === 'video_likes' ? 'videoLikes'
    : table === 'video_comments' ? 'comments'
    : table === 'video_comment_likes' ? 'commentLikes'
    : table === 'video_shares' ? 'shares'
    : table === 'video_saves' ? 'saves'
    : table === 'video_reposts' ? 'reposts'
    : table === 'follows' ? 'followers' : 'likes';
  recipientIds = recipientIds.filter((id) => {
    if (blockedBy.has(id)) return false;
    const p = (profs || []).find((x: any) => x.id === id);
    const n = p?.settings?.notifications || {};
    if (n.phone === false) return false;      // band-app notification off hai
    if (n[kind] === false) return false;      // is qisam ki notification off hai
    return true;
  });
  if (!recipientIds.length) return new Response('all muted/blocked', { status: 200 });

  const { data: subs } = await sb.from('push_subscriptions')
    .select('*').in('user_id', recipientIds);
  if (!subs?.length) return new Response('no subscriptions', { status: 200 });

  webpush.setVapidDetails(
    Deno.env.get('VAPID_SUBJECT') || 'mailto:tehsinu297@gmail.com',
    Deno.env.get('VAPID_PUBLIC_KEY')!,
    Deno.env.get('VAPID_PRIVATE_KEY')!,
  );
  if (!bodyText) bodyText = preview(rec.body);
  // v106: har recipient ki preview setting + sender ki photo privacy
  const photoPriv = sender?.settings?.privacy?.photo || 'sab';
  let friendIds = new Set<string>();
  if (photoPriv === 'dost') {
    const { data: fr } = await sb.from('friendships').select('requester,addressee')
      .eq('status', 'accepted')
      .or(`requester.eq.${actorId},addressee.eq.${actorId}`);
    friendIds = new Set((fr || []).map((f: any) =>
      f.requester === actorId ? f.addressee : f.requester));
  }
  const noteFor = (recipientId: string) => {
    const p = (profs || []).find((x: any) => x.id === recipientId);
    const n = p?.settings?.notifications || {};
    const hidePreview = n.preview === false && table !== 'call_invites';
    const canPhoto = photoPriv === 'sab' || recipientId === actorId
      || (photoPriv === 'dost' && friendIds.has(recipientId));
    return JSON.stringify({
      title: hidePreview ? 'GupShup' : title,
      body: hidePreview
        ? (table === 'friendships' ? 'Friend request update'
          : table === 'status_likes' ? 'New status like'
          : table === 'follows' ? 'New follower'
          : table.startsWith('video_') ? 'New activity on your video'
          : 'New message')
        : bodyText,
      tag, url, chat, group, open, conv,
      icon: !hidePreview && canPhoto && /^https:\/\//.test(icon) ? icon : '',
    });
  };

  let sent = 0;
  await Promise.all(subs.map(async (s: any) => {
    try {
      await webpush.sendNotification(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        noteFor(s.user_id),
        { TTL: ttl, urgency: 'high', topic: tag.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 32) },
      );
      sent++;
    } catch (err: any) {
      // Subscription mar gayi (app delete / browser saaf) — saaf kar do
      if (err?.statusCode === 404 || err?.statusCode === 410) {
        await sb.from('push_subscriptions').delete().eq('endpoint', s.endpoint);
      }
    }
  }));
  // v90: push phone ki taraf nikal gaya to delivered (2 tick) mark karo,
  // taake dost app band karke bahar ho, data on ho, to bhi bhejne walay
  // ko 2 tick dikhen. Asal phone-receipt service worker bhi mark karta hai.
  if (table === 'messages' && sent > 0 && rec.id) {
    try {
      await sb.from('messages')
        .update({ delivered_at: new Date().toISOString() })
        .eq('id', rec.id).is('delivered_at', null);
    } catch (err) { /* tick na lage to bhi notification ja chuki hai */ }
  }
  return new Response(JSON.stringify({ sent }), {
    status: 200, headers: { 'Content-Type': 'application/json' },
  });
});
