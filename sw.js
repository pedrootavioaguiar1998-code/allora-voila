/* Deixa o app funcionar sem internet. Busca a versão nova quando há rede e guarda uma cópia.
   O áudio (som/) fica em um cache próprio: o nome do arquivo muda quando o conteúdo muda, então a cópia guardada sempre vale. */
const CACHE = 'allora-voila-5', SOM = 'allora-voila-som';
const TUDO = ['./', 'index.html', 'css/app.css', 'js/frases.js', 'js/cenas.js', 'js/extras.js', 'js/arte.js', 'js/anima.js', 'js/sons.js', 'js/voz.js', 'js/app.js', 'js/palco.js', 'js/quiz.js', 'js/jogos.js', 'fonts/jost-latin.woff2', 'fonts/jost-latin-ext.woff2', 'icons/icone-192.png', 'icons/icone-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(TUDO.map(u => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('allora-voila-') && k != CACHE && k != SOM).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const guarda = (nome, pedido, r) => { if (r.ok) { const c = r.clone(); caches.open(nome).then(k => k.put(pedido, c)).catch(() => {}); } return r; };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method != 'GET' || u.origin != location.origin) return;
  if (u.pathname.includes('/som/')) return e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(r => guarda(SOM, e.request, r))));
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => guarda(CACHE, e.request, r)).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
