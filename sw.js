/* =========================================================
   sw.js — the "service worker" that makes the coach work offline
   ---------------------------------------------------------
   Online  → always fetch the newest files (so updates show right
             away) and quietly refresh the saved copy.
   Offline → use the saved copy. The metronome, plans, and log
             all work with no internet.

   IF YOU ADD A NEW FILE OR PAGE: add its path to FILES below,
   and change VERSION (e.g. "ppc-v2") so phones re-save.
   ========================================================= */

const VERSION = "ppc-v6";  // bump on every update

const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "favicon.svg",
  "icon-192.png",
  "icon-512.png",
  "css/base.css",
  "css/pages.css",
  "js/theme.js",
  "js/main.js",
  "js/home.js",
  "js/data.js",
  "js/log-store.js",
  "js/metronome-engine.js",
  "js/tick-worker.js",
  "js/count-setup.js",
  "js/count.js",
  "plan/index.html",
  "plan/plan.js",
  "quick/index.html",
  "quick/quick.js",
  "metronome/index.html",
  "metronome/metronome.js",
  "log/index.html",
  "log/log.js",
  "about/index.html",
  "privacy/index.html"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION)
      .then(function (cache) { // cache: "reload" = download fresh, never reuse an older copy
        return cache.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) { if (key !== VERSION) return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;   // fonts, links: straight to the network

  // cache: "no-cache" = always check for a newer version (GitHub Pages
  // would otherwise let phones show old files for up to 10 minutes).
  // Navigate requests must be rebuilt, or the browser throws.
  const fresh = request.mode === "navigate"
    ? new Request(request.url, { cache: "no-cache", credentials: request.credentials })
    : new Request(request, { cache: "no-cache" });

  event.respondWith(
    fetch(fresh)
      .then(function (response) {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(VERSION).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      })
      .catch(function () {
        return caches.match(request, { ignoreSearch: true }).then(function (saved) {
          if (saved) return saved;
          if (request.mode === "navigate") return caches.match("index.html");
          return Response.error();
        });
      })
  );
});
