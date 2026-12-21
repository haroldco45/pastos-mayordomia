const CACHE = 'mayordomia-pastos-v27';
const ARCHIVOS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './fotos/orilla-ganado-quebrada.jpg', './fotos/seis-franjas.jpg', './fotos/seis-pasto.jpg', './fotos/seis-agua.jpg', './fotos/seis-bebedero.jpg', './fotos/seis-sal.jpg', './fotos/seis-saladero.jpg', './fotos/seis-sombra.jpg', './fotos/seis-arbol.jpg', './fotos/seis-garrapatas.jpg', './fotos/seis-cuaderno.jpg', './fotos/seis-cria.jpg', './fotos/seis-calostro.jpg', './fotos/seis-ternero.jpg', './fotos/giro-hato.jpg', './fotos/giro-cruce.jpg', './fotos/giro-corral.jpg', './fotos/giro-cebu.jpg', './fotos/giro-ordeno.jpg', './fotos/giro-ternera.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const local = new URL(e.request.url).origin === location.origin;
  if (local) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  } else {
    e.respondWith(
      fetch(e.request).then(r => {
        const copia = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia));
        return r;
      }).catch(() => caches.match(e.request))
    );
  }
});
