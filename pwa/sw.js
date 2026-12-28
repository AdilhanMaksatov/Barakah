// The build injects a content-based cache name and a closed list of static assets.
const cacheName = "barakah-shell-__VERSION__";
const files = __FILES__;
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await Promise.all(files.map(async path => {
      const response = await fetch(path, { cache: "reload", redirect: "error" });
      const mime = response.headers.get("Content-Type") || "";
      if (!response.ok || (path.endsWith(".js") && !mime.includes("javascript")) ||
          (path === "/" && !(await response.clone().text()).includes("barakah-shell"))) {
        throw new Error("Не удалось сохранить " + path);
      }
      await cache.put(path, response);
    }));
  })());
});
// Wait for open windows to close before switching to a new version.
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith("barakah-shell-") && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  const path = url.pathname === "/index.html" ? "/" : url.pathname;
  if (!files.includes(path)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(path)) || fetch(event.request);
  })());
});
