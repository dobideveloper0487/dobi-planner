/* 인터넷이 없어도 열리게 한다. 화면은 새것을 먼저, 글꼴과 그림은 저장해 둔 것을 먼저 쓴다. 기록은 여기 저장하지 않는다. */
const V = 'dobi-2', KEEP = ['gimjuim.woff2', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'manifest.webmanifest', ...KEEP]))) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('dobi-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const save = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(V).then(x => x.put(e.request, c))) } return r };
  if (KEEP.some(k => u.pathname.endsWith('/' + k))) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(save)));
  else e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(save).catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
