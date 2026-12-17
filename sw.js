const CACHE_NAME = "makan-minum-sampai-bersih-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./tf.min.js",
  "./tm-image.min.js",
  "./model.json",
  "./metadata.json",
  "./weights.bin"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("fetch", (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});

