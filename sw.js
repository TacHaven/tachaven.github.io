/* Specter PWA Service Worker (GitHub Pages • Network-First for HTML/Manifest, Cache-First for immutable Blueprints) */
const CACHE_NAME = 'specter-ghp-v3.34.10';
const BP_CACHE = 'specter-blueprints-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-64.png',
  './icon-192.png',
  './icon-512.png',
  './favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== BP_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isManifestOrHtml =
    req.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/manifest.json') ||
    url.pathname.endsWith('/assets/blueprints/manifest.json');

  if (isManifestOrHtml) {
    event.respondWith(
      fetch(req.mode === 'navigate' ? req : new Request(req, { cache: 'no-cache' }))
        .then((res) => {
          if (res && res.ok) {
            const targetCache = url.pathname.includes('/assets/blueprints/') ? BP_CACHE : CACHE_NAME;
            const copy = res.clone();
            caches.open(targetCache).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
    );
    return;
  }

  if (url.pathname.includes('/assets/blueprints/')) {
    event.respondWith(
      caches.open(BP_CACHE).then((cache) =>
        cache.match(req).then((hit) => {
          if (hit) return hit;
          return fetch(req).then((res) => {
            if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
            return res;
          }).catch(() => new Response('', { status: 404, statusText: 'Offline' }));
        })
      )
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
