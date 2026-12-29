// Naikkan angka versi setiap kali ada file yang diubah
const VERSION = "dzace-v6";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/style.css",
  "js/script.js",
  "svg/icon.svg",
  "svg/masjid.svg",
  "img/icon-192.png",
  "img/icon-512.png",
  "img/apple-touch-icon.png",
];
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(VERSION)
      .then((c) => c.addAll(FILES))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("dzace-") && k !== VERSION)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  const font =
    url.hostname.endsWith("gstatic.com") ||
    url.hostname === "fonts.googleapis.com";
  if (e.request.method !== "GET" || (url.origin !== location.origin && !font))
    return;
  e.respondWith(
    caches.match(e.request).then(
      (hit) =>
        hit ||
        fetch(e.request).then((res) => {
          const copy = res.clone();
          if (res.ok || res.type === "opaque")
            caches.open(VERSION).then((c) => c.put(e.request, copy));
          return res;
        }),
    ),
  );
});
