// Guarda a app no iPad para funcionar sem internet.
// Ao mudar qualquer ficheiro, subir a VERSAO para o iPad buscar a nova.
const VERSAO = 'cronometro-v3';
const FICHEIROS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/cronometro.js',
  './js/ecra-ligado.js',
  './js/faixas.js',
  './js/formatar.js',
  './js/nome-atleta.js',
  './js/relogio.js',
  './js/textos.js',
  './icons/icone-180.png',
  './icons/icone-192.png',
  './icons/icone-512.png',
];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(VERSAO).then((c) => c.addAll(FICHEIROS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

// Primeiro a cópia guardada; só pede à rede o que não estiver guardado.
// Só trata pedidos GET da própria app.
self.addEventListener('fetch', (ev) => {
  const url = new URL(ev.request.url);
  if (ev.request.method !== 'GET' || url.origin !== self.location.origin) return;
  ev.respondWith(
    caches.match(ev.request, { ignoreSearch: true }).then((guardado) => guardado ?? fetch(ev.request)),
  );
});
