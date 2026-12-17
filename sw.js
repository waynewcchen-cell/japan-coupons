const SHELL = "japan-coupons-shell-v85";
const IMG = "japan-coupons-img-v2";
const CORE = ["./", "./index.html", "./data.js", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(SHELL).then(c => Promise.allSettled(
      CORE.map(async u => {
        const res = await fetch(new Request(u, { cache: "no-cache" }));
        if (res.ok) await c.put(u, res);
      })
    ))
  );
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== IMG).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  if (url.pathname.includes("/img/")) {
    e.respondWith(
      caches.open(IMG).then(async cache => {
        const cached = await cache.match(e.request);
        if (cached) return cached;
        const res = await fetch(e.request);
        if (res.ok) cache.put(e.request, res.clone());
        return res;
      })
    );
    return;
  }

  e.respondWith(
    caches.open(SHELL).then(async cache => {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      const net = fetch(new Request(e.request, { cache: "no-cache" })).then(async res => {
        if (res.ok) {
          if (cached) {
            const [a, b] = await Promise.all([cached.clone().text(), res.clone().text()]);
            if (a !== b) {
              await cache.put(e.request, res.clone());
              const cs = await self.clients.matchAll();
              cs.forEach(c => c.postMessage("updated"));
            }
          } else {
            cache.put(e.request, res.clone());
          }
        }
        return res;
      }).catch(() => null);
      if (cached) { e.waitUntil(net); return cached; }
      return (await net) || Response.error();
    })
  );
});
