// Specter Service Worker — GitHub Pages & Offline PWA (v3.40.3)
const CACHE_NAME = 'specter-ghp-v3.40.3';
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

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(k => (k !== CACHE_NAME && k !== BP_CACHE) ? caches.delete(k) : Promise.resolve())
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  const d = event && event.data;
  if (!d || typeof d !== 'object') return;
  if (d.type === 'SPECTER_SKIP_WAITING') {
    self.skipWaiting();
  } else if (d.type === 'SPECTER_OFFLINE_SW_UPDATE' && typeof d.htmlText === 'string' && d.htmlText.length > 100000) {
    event.waitUntil(
      caches.open(CACHE_NAME).then(async cache => {
        const hdrs = { 'Content-Type': 'text/html; charset=utf-8' };
        await cache.put('./index.html', new Response(d.htmlText, { status: 200, headers: hdrs }));
        await cache.put('./', new Response(d.htmlText, { status: 200, headers: hdrs }));
        if (event.source && event.source.postMessage) {
          event.source.postMessage({ type: 'SPECTER_OFFLINE_SW_UPDATED', ok: true, cache: CACHE_NAME });
        }
      }).catch(err => {
        if (event.source && event.source.postMessage) {
          event.source.postMessage({ type: 'SPECTER_OFFLINE_SW_UPDATED', ok: false, error: String(err) });
        }
      })
    );
  }
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol === 'tauri:' || url.protocol === 'asset:') return;
  if (url.origin !== self.location.origin) return;

  if (url.pathname.includes('/assets/blueprints/')) {
    if (url.pathname.endsWith('/manifest.json')) {
      event.respondWith(
        fetch(req, { cache: 'no-cache' }).then(resp => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(BP_CACHE).then(c => c.put(req, copy)).catch(() => {});
          }
          return resp;
        }).catch(() => caches.open(BP_CACHE).then(c => c.match(req)))
      );
      return;
    }
    event.respondWith(
      caches.open(BP_CACHE).then(cache =>
        cache.match(req).then(hit => {
          if (hit) return hit;
          return fetch(req).then(resp => {
            if (resp && resp.ok) cache.put(req, resp.clone()).catch(() => {});
            return resp;
          });
        })
      ).catch(() => fetch(req))
    );
    return;
  }

  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html') || url.pathname.endsWith('manifest.json')) {
    event.respondWith(
      fetch(req.url, { cache: 'no-cache' }).then(resp => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
        }
        return resp;
      }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(resp => {
      if (resp && resp.ok) {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
      }
      return resp;
    }))
  );
});
