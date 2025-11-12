const CACHE = "famcane-checklist-v1";
const ASSETS = ["./","./index.html","./styles.css","./app.js","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS))); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))); });
self.addEventListener("fetch", (e) => {
  const { request } = e;
  if (request.method === "GET" && new URL(request.url).origin === self.location.origin) {
    e.respondWith(caches.match(request).then(cached => cached || fetch(request).then(resp => {
      const copy = resp.clone(); caches.open(CACHE).then(cache => cache.put(request, copy)); return resp;
    })));
  }
});