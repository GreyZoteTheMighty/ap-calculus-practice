/* Service worker: makes the app work offline.

   - The app's own files (page, script, styles, questions) are fetched from the network
     first, so people who are online always get the latest questions. The saved copy is
     used when offline or when the network is too slow. No version bump is needed when
     you edit them.
   - Files in vendor/ and icons/ rarely change, so the saved copy is used first. If you
     replace one of those, bump CACHE below.
   - If you add a new file the app needs, add it to FILES. */
"use strict";

var PREFIX = "apcalc-";
var CACHE = PREFIX + "v1";
var SLOW_MS = 4000;

var FILES = [
  "./",
  "styles.css",
  "app.js",
  "pwa.js",
  "manifest.webmanifest",
  "data/units.js",
  "data/questions.js",
  "data/questions-extra.js",
  "data/questions-extra2.js",
  "data/questions-extra3.js",
  "data/frq.js",
  "data/frq-extra.js",
  "vendor/mathjax-3.2.2/tex-svg.js",
  "vendor/fonts/fonts.css",
  "vendor/fonts/inter.woff2",
  "vendor/fonts/space-grotesk.woff2",
  "vendor/fonts/jetbrains-mono.woff2",
  "vendor/fonts/stix-two-text.woff2",
  "vendor/fonts/stix-two-text-italic.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    // Other projects on the same github.io address share this storage: only touch our own.
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf(PREFIX) === 0 && k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function fromNetwork(request, key) {
  return fetch(request).then(function (response) {
    if (!response.ok || response.redirected) return response;
    var copy = response.clone();
    return caches.open(CACHE)
      .then(function (cache) { return cache.put(key, copy); })
      .catch(function () {}) // e.g. storage full: still serve the page
      .then(function () { return response; });
  });
}

function networkFirst(event, key) {
  var network = fromNetwork(event.request, key);
  event.waitUntil(network.catch(function () {}));
  return caches.match(key, { cacheName: CACHE }).then(function (saved) {
    if (!saved) return network;
    var slow = new Promise(function (resolve) { setTimeout(function () { resolve(saved); }, SLOW_MS); });
    return Promise.race([network.catch(function () { return saved; }), slow]);
  });
}

function cacheFirst(event, key) {
  return caches.match(key, { cacheName: CACHE }).then(function (saved) {
    return saved || fromNetwork(event.request, key);
  });
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;
  var url = new URL(request.url);
  var scope = self.registration.scope;
  if (url.href.indexOf(scope) !== 0) return;

  var path = url.pathname.slice(new URL(scope).pathname.length);
  // The page itself is saved once, whatever ?query it was opened with.
  if (path === "" || path === "index.html") { event.respondWith(networkFirst(event, scope)); return; }
  var key = scope + path;
  event.respondWith(/^(vendor|icons)\//.test(path) ? cacheFirst(event, key) : networkFirst(event, key));
});
