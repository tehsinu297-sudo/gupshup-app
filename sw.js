// GupShup service worker — v28
// Har deploy par CACHE version aur index.html ke ?v= number barhao.
const CACHE = 'gupshup-v67';
const ASSETS = ['./', 'index.html', 'styles.css?v=67', 'app.js?v=67', 'config.js?v=67', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-192.png', 'icons/icon-maskable-512.png', 'assets/room-city.jpg', 'assets/room-pakistan.jpg', 'assets/room-world.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      // v58: skipWaiting NAHI — naya version khamoshi se intezaar karega,
      // app band karke dobara khulne par khud lag jayega. Koi banner/reload nahi.
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))) // purane saare cache saaf
      // v58: clients.claim NAHI — khula hua page disturb nahi hoga.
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
  // Network-first: pehle internet se taaza file, cache sirf offline fallback.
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
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
  const title = d.title || 'GupShup';
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || 'Naya message aaya hai',
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    vibrate: [120, 60, 120],
    tag: d.tag || 'gupshup',
    renotify: true,
    silent: false,
    timestamp: Date.now(),
    data: { url: d.url || './', chat: d.chat || '', group: d.group || '', open: d.open || '' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {};
  const target = new URL(d.url || './', self.location.href).href;
  e.waitUntil((async () => {
    const wins = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if (w.url.startsWith(self.location.origin)) {
        await w.focus();
        w.postMessage({ type: 'open-chat', chat: d.chat, group: d.group, open: d.open });
        return;
      }
    }
    await clients.openWindow(target);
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
