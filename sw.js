// GupShup service worker — v14
// Har deploy par CACHE version aur index.html ke ?v= number barhao.
const CACHE = 'gupshup-v14';
const ASSETS = ['./', 'index.html', 'styles.css?v=14', 'app.js?v=14', 'config.js?v=14', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-192.png', 'icons/icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting()) // naya SW foran active ho, purane ka intezaar nahi
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))) // purane saare cache saaf
      .then(() => self.clients.claim()) // khule hue pages foran naye SW ke control mein
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('supabase.co')) return; // backend hamesha live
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
