"use strict";
/* PawLoop OS service worker — offline app shell. Bump VERSION on each deploy. */
const VERSION = "pawloop-v22";
const CORE = [
  ".", "index.html", "styles.css", "texture3d.css", "living.css", "glass.css", "sprint.css", "perf.css", "shaped3d.css", "stage.css", "app.js", "enhancements.js", "texture3d.js", "living.js", "perf.js", "shaped3d.js", "manifest.webmanifest",
  "fonts/spacegrotesk-var.woff2", "fonts/ibmplexsans-var.woff2",
  "fonts/ibmplexmono-400.woff2", "fonts/ibmplexmono-600.woff2",
  "icons/icon-192.png", "icons/icon-512.png",
  "img/miso.jpg", "img/barkley.jpg", "img/pipit.jpg", "img/rocky.jpg",
  "img/luna.jpg", "img/kopi.jpg", "img/siti.jpg", "img/milo.jpg",
  "img/thumb/miso.jpg", "img/thumb/barkley.jpg", "img/thumb/pipit.jpg", "img/thumb/rocky.jpg",
  "img/thumb/luna.jpg", "img/thumb/kopi.jpg", "img/thumb/siti.jpg", "img/thumb/milo.jpg"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      const net = fetch(e.request).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit || caches.match("index.html"));
      return hit || net;
    })
  );
});
