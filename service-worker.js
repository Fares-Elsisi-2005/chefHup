const CACHE = 'chefhub-v1';
const files = [
  '/',
  '/index.html',
  '/dishes.html',
  '/dish-detail.html',
  '/order.html',
  '/chefs.html',
  '/style.css',
  '/sw-register.js',
  '/manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(files))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});