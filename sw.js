/* Deixa o app funcionar sem internet. Busca a versão nova quando há rede e guarda uma cópia. */
const CACHE = 'allora-voila-2';
const TUDO = ['./', 'index.html', 'css/app.css', 'js/frases.js', 'js/cenas.js', 'js/extras.js', 'js/arte.js', 'js/voz.js', 'js/app.js', 'js/palco.js', 'js/jogos.js', 'fonts/jost-latin.woff2', 'fonts/jost-latin-ext.woff2', 'icons/icone-192.png', 'icons/icone-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(TUDO)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('allora-voila-') && k != CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method != 'GET' || new URL(e.request.url).origin != location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
