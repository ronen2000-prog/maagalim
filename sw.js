const CACHE = "maagalim-9a952fbd50";
const FILES = ["./", "app.bin", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(FILES.map(f => new Request(f, {cache:"reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(x => x.startsWith("maagalim-") && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const root = new URL("./", self.registration.scope).pathname, path = new URL(e.request.url).pathname;
  const page = e.request.mode === "navigate" && (path === root || path === root + "index.html");
  e.respondWith(caches.open(CACHE).then(c => c.match(page ? "./" : e.request)).then(m => m || fetch(e.request)));
});
