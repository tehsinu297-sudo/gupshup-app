// GupShup service worker — v28
// Har deploy par CACHE version aur index.html ke ?v= number barhao.
const CACHE = 'gupshup-v154';
const ASSETS = ['./', 'index.html', 'styles.css?v=154', 'app.js?v=154', 'config.js?v=154', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/badge-96.png', 'icons/badge-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      // v150: skipWaiting NAHI — naya version khamoshi se intezaar
      // karega, app band karke dobara khulne par khud lag jayega.
      // v149 ka skipWaiting khule page ko bar bar refresh jaisa
      // disturb karta tha, is liye wapas band kar diya.
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))) // purane saare cache saaf
      // v150: clients.claim NAHI — khula hua page disturb nahi hoga,
      // naya worker sirf agli dafa khulne par sambhalega.
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('supabase.co')) return; // backend + status/chat video hamesha seedha network se
  // Video streaming (range requests) kabhi cache se nahi — warna video rukti hai aur awaaz peeche reh jati hai
  if (req.headers.get('range') || /\.(mp4|webm|mov|m4v|mp3|ogg|m4a)$/i.test(url.pathname)) return;
  if (url.origin !== self.location.origin) return;
  // v122 speed: version wali files (?v=) cache-first — click karte hi
  // foran khule, har dafa 1MB network se na aaye. Naya version naya
  // ?v= number lata hai, is liye purani file kabhi nahi chipakti.
  if (url.search.includes('v=') || /\.(png|jpg|jpeg|webp|svg|ico)$/i.test(url.pathname)) {
    e.respondWith(
      caches.match(req, { ignoreSearch: false }).then(hit => hit || fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }))
    );
    return;
  }
  // Baaki (index waghera): network-first, cache offline fallback.
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});

// v16: app band ho to bhi notification (Web Push)
// v70: GupShup ki tarah notification par hi Reply + Mark as read.
// Jawab yahin se Supabase ko jata hai — login ki taaza chabi app ne
// is phone ke IndexedDB mein rakhi hoti hai (logout par mit jati hai).
// Chabi purani ho jaye to jawab line (queue) mein khara reh kar app
// khulte hi chala jata hai. Awaaz: band app mein phone khud awaaz
// deta hai, website apni awaaz nahi baja sakti — is liye vibration
// ka andaaz GupShup wala rakha hai taake pehchan ho jaye.
const NOTIF_VIBRATE = [250, 100, 250]; // v105 mazboot vibration taake banner screen par pop ho
function swIdb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('gupshup-sw', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function swKvGet(k) {
  try {
    const db = await swIdb();
    return await new Promise((res, rej) => {
      const q = db.transaction('kv').objectStore('kv').get(k);
      q.onsuccess = () => res(q.result);
      q.onerror = () => rej(q.error);
    });
  } catch (err) { return undefined; }
}
async function swKvSet(k, v) {
  try {
    const db = await swIdb();
    await new Promise((res, rej) => {
      const q = db.transaction('kv', 'readwrite').objectStore('kv').put(v, k);
      q.onsuccess = res; q.onerror = () => rej(q.error);
    });
  } catch (err) {}
}
async function queueNotif(item) {
  const q = await swKvGet('queue');
  const arr = Array.isArray(q) ? q : [];
  arr.push(item);
  await swKvSet('queue', arr.slice(-20));
}
async function swApi(auth, path, opts) {
  const res = await fetch(auth.url + path, {
    ...opts,
    headers: {
      apikey: auth.anon,
      Authorization: 'Bearer ' + auth.token,
      'Content-Type': 'application/json',
      ...(opts && opts.headers ? opts.headers : {}),
    },
  });
  if (!res.ok) throw new Error('api ' + res.status);
  const txt = await res.text();
  return txt ? JSON.parse(txt) : null;
}
async function findConversation(auth, otherId) {
  const rows = await swApi(auth,
    '/rest/v1/conversation_members?select=conversation_id,user_id&user_id=in.('
    + auth.user_id + ',' + otherId + ')', { method: 'GET' });
  const mine = new Set((rows || []).filter(r => r.user_id === auth.user_id)
    .map(r => r.conversation_id));
  const hit = (rows || []).find(r => r.user_id === otherId && mine.has(r.conversation_id));
  return hit ? hit.conversation_id : null;
}
async function notifReply(d, text) {
  const auth = await swKvGet('auth');
  const fresh = auth && auth.token && (!auth.expires_at
    || auth.expires_at * 1000 > Date.now() + 30000);
  if (!fresh) { await queueNotif({ type: 'reply', chat: d.chat || '', group: d.group || '', text }); return 'queued'; }
  try {
    if (d.group) {
      await swApi(auth, '/rest/v1/group_messages', {
        method: 'POST',
        body: JSON.stringify({ group_id: d.group, sender: auth.user_id, body: text }),
      });
    } else if (d.chat) {
      const cid = d.conv || await findConversation(auth, d.chat);
      if (!cid) throw new Error('no conversation');
      await swApi(auth, '/rest/v1/messages', {
        method: 'POST',
        body: JSON.stringify({ conversation_id: cid, sender: auth.user_id, body: text }),
      });
    } else return 'skip';
    return 'sent';
  } catch (err) {
    await queueNotif({ type: 'reply', chat: d.chat || '', group: d.group || '', text });
    return 'queued';
  }
}
async function notifMarkRead(d) {
  const auth = await swKvGet('auth');
  const fresh = auth && auth.token && (!auth.expires_at
    || auth.expires_at * 1000 > Date.now() + 30000);
  if (d.group) { await queueNotif({ type: 'read-group', group: d.group }); return; }
  if (!d.chat || !fresh) return;
  try {
    const cid = d.conv || await findConversation(auth, d.chat);
    if (!cid) return;
    await swApi(auth, '/rest/v1/messages?conversation_id=eq.' + cid
      + '&sender=eq.' + d.chat + '&read_at=is.null', {
      method: 'PATCH',
      body: JSON.stringify({ read_at: new Date().toISOString() }),
    });
  } catch (err) {}
}
/* v89: notification se hi Block / Mute — WhatsApp ki tarah.
   Block asal blocks table mein jata hai; group mute asal
   group_members.muted; private mute app ki chatPrefs mein queue se
   lagta hai (app khulte hi) aur khuli app ko foran bata bhi dete hain. */
async function notifBlock(d) {
  if (!d.chat) return;
  const auth = await swKvGet('auth');
  const fresh = auth && auth.token && (!auth.expires_at
    || auth.expires_at * 1000 > Date.now() + 30000);
  if (fresh) {
    try {
      await swApi(auth, '/rest/v1/blocks', { method: 'POST',
        headers: { Prefer: 'resolution=ignore-duplicates' },
        body: JSON.stringify({ blocker: auth.user_id, blocked: d.chat }) });
    } catch (err) { await queueNotif({ type: 'block', chat: d.chat }); }
  } else await queueNotif({ type: 'block', chat: d.chat });
  const wins = await clients.matchAll({ type: 'window', includeUncontrolled: true });
  wins.forEach(w => { try { w.postMessage({ type: 'open-chat', open: 'queue' }); } catch (err) {} });
}
async function notifMute(d) {
  await queueNotif({ type: 'mute', chat: d.chat || '', group: d.group || '' });
  const auth = await swKvGet('auth');
  const fresh = auth && auth.token && (!auth.expires_at
    || auth.expires_at * 1000 > Date.now() + 30000);
  if (fresh && d.group) {
    try {
      await swApi(auth, '/rest/v1/group_members?group_id=eq.' + d.group
        + '&user_id=eq.' + auth.user_id, { method: 'PATCH',
        body: JSON.stringify({ muted: true }) });
    } catch (err) {}
  }
  const wins = await clients.matchAll({ type: 'window', includeUncontrolled: true });
  wins.forEach(w => { try { w.postMessage({ type: 'open-chat', open: 'queue' }); } catch (err) {} });
}
async function focusOrOpen(d, openWhat) {
  const target = new URL(d.url || './', self.location.href).href;
  const wins = await clients.matchAll({ type: 'window', includeUncontrolled: true });
  for (const w of wins) {
    if (w.url.startsWith(self.location.origin)) {
      await w.focus();
      w.postMessage({ type: 'open-chat', chat: d.chat, group: d.group,
        open: openWhat || d.open || '' });
      return true;
    }
  }
  await clients.openWindow(target);
  return false;
}
/* v90: push phone tak pohanchte hi delivered (2 tick) mark karo —
   app band ho tab bhi. Login chabi app ne IDB mein rakhi hoti hai;
   chabi purani ho to ye nahi hoga, app khulte hi mark ho jayega.
   v107: saath mein apna last_seen bhi taaza karo. Push pohanchna asal
   saboot hai ke phone data par hai — pehle sirf tick banta tha, dost
   ko phir bhi offline/last seen purana dikhta tha. Ab bhejne walay ko
   Online bhi dikhega. Group push par bhi yehi hoga. */
async function markDeliveredFromPush(d) {
  const auth = await swKvGet('auth');
  const fresh = auth && auth.token && (!auth.expires_at
    || auth.expires_at * 1000 > Date.now() + 30000);
  if (!fresh) return;
  const now = new Date().toISOString();
  try {
    await swApi(auth, '/rest/v1/profiles?id=eq.' + auth.user_id, {
      method: 'PATCH',
      body: JSON.stringify({ last_seen: now }),
    });
  } catch (err) {}
  if (!d.chat) return;
  try {
    const cid = d.conv || await findConversation(auth, d.chat);
    if (!cid) return;
    await swApi(auth, '/rest/v1/messages?conversation_id=eq.' + cid
      + '&sender=eq.' + d.chat + '&delivered_at=is.null', {
      method: 'PATCH',
      body: JSON.stringify({ delivered_at: now }),
    });
  } catch (err) {}
}
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
  let title = d.title || 'GupShup';
  const knownEn = [
    ['Voice message bheja hai','Voice message sent'],
    ['Sticker bheja hai','Sticker sent'],
    ['Photo bheji hai','Photo sent'],
    ['Video bheji hai','Video sent'],
    ['Naya message aaya hai','New message'],
    ['Tumhein friend request bheji hai','Sent you a friend request'],
    ['Tumhari friend request accept kar li hai','Accepted your friend request'],
    ['Tumhara status like kiya hai','Liked your status'],
    ['Video call aa rahi hai','Incoming video call'],
    ['Voice call aa rahi hai','Incoming voice call'],
  ];
  const knownUr = knownEn.map(([ur,en]) => [en,ur]);
  const isCall = String(d.tag || '').startsWith('call-');
  const canReply = !isCall && !d.open && (d.chat || d.group);
  const opts = {
    body: d.body || 'New message',
    icon: (typeof d.icon === 'string' && /^https:\/\//.test(d.icon)) ? d.icon : 'icons/icon-192.png',
    badge: 'icons/badge-96.png',
    vibrate: NOTIF_VIBRATE,
    tag: d.tag || 'gupshup',
    renotify: true,
    silent: false,
    requireInteraction: isCall, // v87 sirf call ruke, message banner khud hat jaye shade mein rahe
    timestamp: Date.now(),
    /* v89 WhatsApp walay actions: private Reply/Block/Mute, group Reply/Mute.
       Friend request/status (d.open) aur call par ye nahi aate. */
    actions: canReply ? (d.group ? [
      { action: 'reply', type: 'text', title: 'Reply', placeholder: 'Reply…' },
      { action: 'mute', title: 'Mute' },
    ] : [
      { action: 'reply', type: 'text', title: 'Reply', placeholder: 'Reply…' },
      { action: 'block', title: 'Block' },
      { action: 'mute', title: 'Mute' },
    ]) : [],
    data: { url: d.url || './', chat: d.chat || '', group: d.group || '',
      conv: d.conv || '', open: d.open || '' },
  };
  e.waitUntil((async () => {
    /* v106: user ki notification settings + language yahin lagti hain */
    let prefs = null, lang = 'en';
    try { prefs = await swKvGet('notifPrefs'); } catch (err) {}
    try { lang = (await swKvGet('lang')) || (prefs && prefs.lang) || 'en'; } catch (err) {}
    if (typeof d.body === 'string') {
      const pairs = lang === 'ur' ? knownUr : knownEn;
      for (const [a,b] of pairs) d.body = d.body.split(a).join(b);
      opts.body = d.body || opts.body;
    }
    if (prefs) {
      if (prefs.preview === false && !isCall) {
        title = 'GupShup';
        opts.body = lang === 'ur' ? 'Naya message aaya hai' : 'New message';
        opts.icon = 'icons/icon-192.png';
      }
      if (prefs.sound === false) opts.silent = true;
      if (prefs.vibration === false) opts.vibrate = [];
    }
    /* v92: chhupayi chat ka push — naam, message, DP kuch nahi dikhega.
       Sirf aam si khabar aayegi, tap karne par app khulegi, chat nahi. */
    try {
      const secretKeys = await swKvGet('secretKeys');
      const key = d.chat ? 'chat:' + d.chat : d.group ? 'group:' + d.group : '';
      if (key && Array.isArray(secretKeys) && secretKeys.includes(key)) {
        await self.registration.showNotification('GupShup', {
          body: 'New message', icon: 'icons/icon-192.png',
          badge: 'icons/badge-96.png', vibrate: NOTIF_VIBRATE,
          tag: 'gupshup', renotify: true, silent: false,
          timestamp: Date.now(), data: { url: './' },
        });
        await markDeliveredFromPush(opts.data);
        return;
      }
    } catch (err) {}
    /* v110: mute ki hui chat ki notification bilkul nahi */
    try {
      const mutedKeys = await swKvGet('mutedKeys');
      const mk = d.chat ? 'chat:' + d.chat : d.group ? 'group:' + d.group : '';
      if (mk && Array.isArray(mutedKeys) && mutedKeys.includes(mk) && !isCall) {
        await markDeliveredFromPush(opts.data);
        return;
      }
    } catch (err) {}
    /* v71: user ka chuna hua vibration andaaz (app ne IDB mein rakha hai) */
    try {
      const vib = await swKvGet('vib');
      if (Array.isArray(vib) && vib.every(n => typeof n === 'number') && vib.length)
        opts.vibrate = vib;
    } catch (err) {}
    /* v90: vibration kabhi khaali nahi — bina awaaz/vibration ke phone
       notification screen par pop nahi karta, sirf shade mein rakhta hai.
       Actions phone ki had (maxActions) se zyada nahi bhejte. */
    if ((!opts.vibrate || !opts.vibrate.length) && !(prefs && prefs.vibration === false))
      opts.vibrate = NOTIF_VIBRATE;
    const maxA = (typeof Notification !== 'undefined' && Notification.maxActions) || 3;
    if (opts.actions && opts.actions.length > maxA) opts.actions = opts.actions.slice(0, maxA);
    await self.registration.showNotification(title, opts);
    await markDeliveredFromPush(opts.data);
    /* v87: dobara alert NAHI — pehle 3.5s baad phir bajta tha, wahi
       tung-tung awaaz thi aur banner bhi ruk jata tha. Ek dafa saaf. */
  })()
    .catch(() => { const o = { ...opts }; delete o.actions;
      return self.registration.showNotification(title, o); }));
});
self.addEventListener('notificationclick', e => {
  const d = e.notification.data || {};
  const action = e.action || '';
  const replyText = (e.reply || '').trim();
  e.notification.close();
  e.waitUntil((async () => {
    if (d.test) {
      await queueNotif({ type: 'test' });
      await focusOrOpen(d, 'queue');
      return;
    }
    if (action === 'cancel-upload') {
      /* v99: shade notification se upload cancel — khuli app ko batao,
         upload wahi chal raha hai, wahi rukega. App na khulegi. */
      const wins = await clients.matchAll({ type: 'window', includeUncontrolled: true });
      wins.forEach(w => { try { w.postMessage({ type: 'cancel-progress', id: d.progressId || '' }); } catch (err) {} });
      return;
    }
    if (action === 'block') { await notifBlock(d); return; }
    if (action === 'mute') { await notifMute(d); return; }
    if (action === 'read') {
      await notifMarkRead(d);
      return; // notification band, app nahi khulegi — GupShup ki tarah
    }
    if (action === 'reply') {
      if (!replyText) { await focusOrOpen(d); return; } // likhne wala khana na mile to chat kholo
      const r = await notifReply(d, replyText);
      if (r === 'sent') {
        // khuli app ko bata do taake chat mein jawab foran dikhe
        const wins = await clients.matchAll({ type: 'window', includeUncontrolled: true });
        wins.forEach(w => { try { w.postMessage({ type: 'open-chat', open: 'replied' }); } catch (err) {} });
        let lang2 = 'en';
        try { lang2 = (await swKvGet('lang')) || 'en'; } catch (err) {}
        await self.registration.showNotification('GupShup', {
          body: (lang2 === 'ur' ? 'Jawab bhej diya: ' : 'Reply sent: ') + replyText.slice(0, 80),
          icon: 'icons/icon-192.png', badge: 'icons/badge-96.png',
          tag: 'gupshup-replied', silent: true,
        });
        const ns = await self.registration.getNotifications({ tag: 'gupshup-replied' });
        setTimeout(() => ns.forEach(n => n.close()), 3500);
      } else {
        await focusOrOpen(d, 'queue');
      }
      return;
    }
    await focusOrOpen(d);
  })());
});

// Subscription browser khud badal de to nayi bana lo (app khulne par save ho jayegi)
self.addEventListener('pushsubscriptionchange', e => {
  e.waitUntil((async () => {
    try {
      const opts = e.oldSubscription && e.oldSubscription.options;
      if (opts) await self.registration.pushManager.subscribe(opts);
    } catch (err) {}
  })());
});
