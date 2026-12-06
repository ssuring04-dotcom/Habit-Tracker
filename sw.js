const V = 'dojangkong-firebase-v7';
const ASSETS = ["./","./index.html","./manifest.webmanifest","./firebase-config.js","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./chi_0.png","./chi_1.png","./chi_2.png","./chi_3.png","./chi_4.png","./chi_5.png","./hachi_0.png","./hachi_1.png","./hachi_2.png","./hachi_3.png","./hachi_4.png","./hachi_5.png","./usa_0.png","./usa_1.png","./usa_2.png","./usa_3.png","./usa_4.png","./usa_5.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && (k === 'v5' || k === 'v6' || k.startsWith('dojangkong-'))).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
 const r=e.request;
 if(r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
 e.respondWith(caches.open(V).then(async c => {
  try { const res=await fetch(r); if(res.ok) { await c.put(r,res.clone()); return res; } return (await c.match(r)) || res; }
  catch(err) { return (await c.match(r)) || (r.mode==='navigate' ? await c.match('./index.html') : Response.error()) || Response.error(); }
 }));
});

