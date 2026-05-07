const CACHE_NAME = "pwa-senha-v2";

const arquivos = [

    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./icon.png"
];

self.addEventListener("install", e => {

    e.waitUntil(

        caches.open(CACHE_NAME)
        .then(cache => {

            cache.addAll(arquivos);

        })
    );
});

self.addEventListener("fetch", e => {

    e.respondWith(

        caches.match(e.request)
        .then(resposta => {

            return resposta || fetch(e.request);

        })
    );
});