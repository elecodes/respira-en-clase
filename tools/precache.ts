import { createHash } from "node:crypto";

/** Archivos que no se guardan para uso sin conexión. */
const EXCLUDE = [/^_headers$/, /\.map$/, /^sw\.js$/, /^\.DS_Store$/];

/** Lista de archivos a precachear (rutas relativas, ordenadas y sin duplicados). */
export function precacheList(files: readonly string[]): string[] {
  const clean = files.map((f) => f.replace(/\\/g, "/").replace(/^\.?\//, "")).filter((f) => f && !EXCLUDE.some((r) => r.test(f)));
  return [...new Set(clean)].sort();
}

/** Versión de la caché: cambia si cambia cualquier archivo (nombre o contenido). */
export function cacheVersion(entries: readonly { path: string; hash: string }[]): string {
  const h = createHash("sha256");
  for (const e of [...entries].sort((a, b) => a.path.localeCompare(b.path))) h.update(`${e.path}:${e.hash}\n`);
  return h.digest("hex").slice(0, 12);
}

/** Código del service worker. Caché primero para lo precacheado; navegaciones sirven index.html (app de una sola página). */
export function serviceWorkerSource(version: string, files: readonly string[]): string {
  return `/* Generado en el build: no editar. */
const CACHE = "respira-${version}";
const FILES = ${JSON.stringify(["./", ...files])};
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("respira-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => { if (e.data === "skipWaiting") self.skipWaiting(); });
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true, ignoreVary: true }) ?? (req.mode === "navigate" ? await cache.match("./", { ignoreVary: true }) : undefined);
    if (hit) return hit;
    try { return await fetch(req); } catch { return Response.error(); }
  })());
});
`;
}
