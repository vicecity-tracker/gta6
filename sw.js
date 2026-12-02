// Cache simples pra funcionar offline depois da primeira visita.
var CACHE = 'leonida-v4';
var CORE = ['./', 'index.html', 'style.css', 'app.js', 'manifest.json', 'data/locations.json', 'data/missables.json', 'data/map-ilustrado.webp', 'icons/icon-192.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  var isStatic = /\/(tiles|pins|icons)\//.test(u.pathname) || /map(-ilustrado)?\.webp$/.test(u.pathname);
  if (isStatic) {
    // imagens: cache primeiro
    e.respondWith(caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return res; });
    }));
  } else {
    // páginas e dados: rede primeiro, cache se offline
    e.respondWith(fetch(e.request).then(function (res) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return res; }).catch(function () { return caches.match(e.request); }));
  }
});
