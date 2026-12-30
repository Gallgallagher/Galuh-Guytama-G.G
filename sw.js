const CACHE_NAME = "galuh-archive-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./javascript.js",
  "./manifest.json",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./galuh.jpeg",
  "./galuh_sepak_bola.jpeg",
  "./campnou.jpg",
  "./trio_msn.jpg",
  "./galuh_futsal.jpeg",
  "./galuh_gaming.jpeg",
  "./galuh_teknologi.jpeg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((res) => res || fetch(event.request))
  );
});