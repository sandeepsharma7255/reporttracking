const CACHE = "dc-reports-2026-12-v1";
const assets = [
  "./",
  "./index.html",
  "./workspace.js",
  "./studio.css",
  "./formulas.js",
  "./dc.svg",
  "./manifest.json",
  "./logo.png",
];
const allowed = new Set(
  assets.map((x) => new URL(x, self.registration.scope).href),
);
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(assets))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE && /^(dc-reports-|sandeep-erp-)/.test(k))
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !allowed.has(e.request.url)) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
