/* Babá do Pet — funciona sem internet.
   Páginas e código: tenta a internet primeiro (assim as atualizações chegam sozinhas) e usa a cópia salva se estiver offline.
   Imagens: usa a cópia salva primeiro. */
const CACHE = 'babypet-v63-guia';
const BASE = ['./', 'index.html', 'guia-implantacao.js', 'manifest.json', 'biblioteca.json', 'biblioteca.en.json', 'i18n-en.js', 'biblioteca.en.json', 'i18n-en.js', 'eventos.json', 'privacidade.html', 'manual.html', 'privacidade-en.html', 'manual-en.html', 'privacidade-en.html', 'manual-en.html', 'icon-192.png', 'icon-512.png', 'sons/cao1.mp3', 'sons/caes.mp3', 'sons/gato.mp3', 'sons/galo.mp3', 'sons/cavalo1.mp3', 'sons/cavalo2.mp3', 'sons/despertador.mp3', 'sons/bipeccaminhao.mp3', 'sons/sirene.mp3', 'sons/aplausos.mp3', 'sons/bebe.mp3'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(BASE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.searchParams.has('t')) return; // consultas de diagnóstico: não guardar no cache
  const imagem = req.destination === 'image';
  e.respondWith(imagem
    ? caches.match(req).then(r => r || fetch(req).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); return res; }))
    : fetch(new Request(req, { cache: 'no-cache' })).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); return res; })
        .catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
});
