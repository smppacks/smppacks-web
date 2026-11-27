// Service worker ringkas: simpan fail asas supaya app boleh dibuka walaupun internet lemah.
const CACHE = 'smp-v30';
const FILES = [
  './', './index.html', './styles.css', './app.js', './lib/qrcode.js', './manifest.json',
  './img/logo.png', './img/apron.jpg', './img/foto-cetakan.jpg', './img/icon-192.png', './img/icon-512.png',
  './img/produk/bn-a.jpg', './img/produk/bn-b.jpg', './img/produk/bn-c.jpg', './img/produk/bn-d.jpg',
  './img/produk/pw-12x12.jpg', './img/produk/pw-12x16.jpg', './img/produk/pw-rj.jpg', './img/produk/pw-7x7.jpg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

// Rangkaian dahulu, cache jika tiada internet.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
