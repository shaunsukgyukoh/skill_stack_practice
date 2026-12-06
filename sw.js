const CACHE_NAME = "stack-path-shell-v1";
const BASE_URL = new URL("./", self.registration.scope);
const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icon.svg",
  "./assets/icon-180.png",
  "./assets/icon-512.png",
  "./src/main.js",
  "./src/styles.css",
  "./src/data/curriculum.js",
  "./src/data/capstone.js",
  "./src/lib/assessment.js",
  "./src/lib/progress.js",
].map((path) => new URL(path, BASE_URL).href);

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("stack-path-") && key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then((response) => {
      if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(new URL("./", BASE_URL).href, response.clone()));
      return response;
    }).catch(() => caches.match(new URL("./", BASE_URL).href)));
    return;
  }
  const updateCache = fetch(request).then((response) => {
    if (response.ok && response.type === "basic") return caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone())).then(() => response);
    return response;
  });
  event.respondWith(caches.match(request).then((cached) => {
    if (cached) {
      event.waitUntil(updateCache.catch(() => {}));
      return cached;
    }
    return updateCache;
  }));
});
