// Primero la red, para que siempre salga lo último; si no hay, lo guardado.
const CAJA = 'mi-banca-1', BASE = ['./', 'manifest.webmanifest', 'perrito.png', 'icono-192.png', 'jugadas.json'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CAJA).then(c => c.addAll(BASE))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mi-banca-') && k !== CAJA).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Los rostros no cambian: primero lo guardado.
  if (u.pathname.includes('/caras/')) return e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CAJA).then(x => x.put(e.request, c))); } return r; })));
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CAJA).then(x => x.put(e.request, c))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
