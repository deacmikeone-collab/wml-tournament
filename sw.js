// WML Tournament app: works offline with the last-loaded data, always tries the network first.
const CACHE = "wml-v11";
const FILES = ["./", "index.html", "playoffs.html", "history.html", "faq.html", "offense.html", "join.html", "offense.json", "schedule.json", "data.json", "manifest.json", "discord.js", "theme.js", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.headers.has("range") || /\.(mp4|webm)$/i.test(new URL(e.request.url).pathname)) return; // let the browser stream video
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
