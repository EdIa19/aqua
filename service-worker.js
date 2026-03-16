const CACHE = "lecturas-v1";

const archivos = [
"./",
"./index.html",
"./manifest.json",
"./icon-192.png",
"./icon-512.png"
];

self.addEventListener("install", e => {

e.waitUntil(
caches.open(CACHE)
.then(cache => cache.addAll(archivos))
);

});

self.addEventListener("fetch", e => {

e.respondWith(
caches.match(e.request)
.then(res => res || fetch(e.request))
);

});