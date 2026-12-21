/* Specter PWA Service Worker — GitHub Pages (Root & Subfolder path-safe)
 * Version: v3.19.2 (Schritt 1 Alpha — TacHaven.github.io)
 * © 2026 Christopher Schmitt
 */
const CACHE_NAME = 'specter-ghp-v3.19.2';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-64.png',
  './icon-192.png',
  './icon-512.png',
  './favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    for (const asset of PRECACHE_ASSETS) {
      try {
        const req = new Request(asset, { cache: 'reload' });
        const resp = await fetch(req);
        if (resp && resp.ok) {
          await cache.put(asset, resp);
        }
      } catch (err) {
        // Offline oder einzelne optionale Datei nicht erreichbar — Install nicht abbrechen
      }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Externe Anfragen (z. B. Google Apps Script Sync, optionale Online-Fotos, ETOPO) direkt durchlassen
  if (url.origin !== self.location.origin) return;

  const isNav = req.mode === 'navigate';
  const isCoreDoc = isNav || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/manifest.json');

  if (isCoreDoc) {
    // Network-First mit cache:'no-cache' umgeht den kurzen GitHub-Pages-HTTP-Cache bei Updates
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const fresh = await fetch(new Request(req.url, { cache: 'no-cache' }));
        if (fresh && fresh.ok) {
          cache.put(isNav ? './index.html' : req, fresh.clone());
          return fresh;
        }
      } catch (err) {
        // Offline-Fallback aus Cache
      }
      const cached = await cache.match(req) || await cache.match('./index.html') || await cache.match('./');
      if (cached) return cached;
      return new Response('Specter ist offline nicht im Cache verfügbar. Bitte einmal online laden.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    })());
    return;
  }

  // Statische lokale Assets (Icons etc.): Cache-First mit Netzwerk-Fallback
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req);
    if (cached) return cached;
    try {
      const resp = await fetch(req);
      if (resp && resp.ok) {
        cache.put(req, resp.clone());
      }
      return resp;
    } catch (err) {
      return new Response('', { status: 404 });
    }
  })());
});
