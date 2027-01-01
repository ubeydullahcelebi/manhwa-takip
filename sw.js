// Önce internetten dener, olmazsa son kaydedilen sayfayı açar.
const CACHE = "manhwa-v2", FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("manhwa-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // Sayfanın kendisi her açılışta sunucuya sorulur, telefonda eski sürüm kalmaz.
  e.respondWith(fetch(e.request, e.request.mode === "navigate" ? {cache:"no-cache"} : {}).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request, {ignoreSearch:true})) || Response.error()));
});
