/* Service worker de la Guía: guarda la página y sus imágenes para usarla sin internet.
   Al publicar cambios en index.html o en assets/, subí el número de CACHE (v1 -> v2). */
var CACHE = 'guia-crisis-v1';
var ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/fondos/crisis-mapa.webp',
  './assets/fondos/matrix-codigo.webp',
  './assets/fondos/romper-cadenas.webp',
  './assets/fondos/terminator-ejercito.webp',
  './assets/fondos/terminator-rostro.webp',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) {
        return key !== CACHE;
      }).map(function (key) {
        return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then(function (hit) {
      if (hit) return hit;
      return fetch(event.request).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) {
          cache.put(event.request, copy);
        });
        return response;
      }).catch(function () {
        if (event.request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
