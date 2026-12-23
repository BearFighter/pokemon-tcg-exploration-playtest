/* Simple asset cache for local playtest. */
const CACHE = 'kanto-journey-v5';

self.addEventListener('install', (event) => { self.skipWaiting(); });
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    self.clients.claim();
  })());
});

function isAsset(url) {
  return /\.(?:fbx|png|jpg|jpeg|webp|gif|wav|mp3|ogg|obj|mtl|glb|gltf|bin|woff2?|ttf)$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isTcgdexApi = url.hostname === 'api.tcgdex.net';
  const isTcgdexAsset = url.hostname === 'assets.tcgdex.net';
  const isSameOrigin = url.origin === self.location.origin;
  const isThreeCdn = url.hostname === 'unpkg.com' && url.pathname.includes('/three@0.160.0/');

  if (isTcgdexApi) return;

  if (isSameOrigin || isTcgdexAsset || isThreeCdn) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(req);
      const cacheFirst = isTcgdexAsset || isThreeCdn || (isSameOrigin && isAsset(url));

      // Cache-first for large immutable assets.
      if (cacheFirst) {
        if (cached) return cached;
        const res = await fetch(req);
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
        return res;
      }

      // Network-first for HTML/JS/CSS so code updates show up.
      try {
        const res = await fetch(req);
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
        return res;
      } catch (err) {
        if (cached) return cached;
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      }
    })());
  }
});
