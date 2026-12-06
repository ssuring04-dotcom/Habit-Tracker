// 오프라인에서도 열리도록 앱 파일을 캐시해 두는 서비스 워커
const V = 'v4';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const same = new URL(r.url).origin === location.origin;
  e.respondWith(
    caches.open(V).then(async c => {
      const hit = await c.match(r, same ? { ignoreSearch: true } : undefined);
      const net = fetch(r)
        .then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res; })
        .catch(() => hit || (same ? c.match('./index.html') : undefined));
      return hit || net;
    })
  );
});
