import { describe, expect, it } from "vitest";
import { cacheVersion, precacheList, serviceWorkerSource } from "../../tools/precache";

describe("precaché", () => {
  it("excluye mapas, el propio sw; ordena y no duplica", () => {
    expect(precacheList(["assets/a.js", "assets/a.js.map", "sw.js", "./index.html", "img\\star.webp", "index.html"]))
      .toEqual(["assets/a.js", "img/star.webp", "index.html"]);
  });
  it("la versión cambia con el contenido y no con el orden", () => {
    const a = [{ path: "a", hash: "1" }, { path: "b", hash: "2" }];
    expect(cacheVersion(a)).toBe(cacheVersion([...a].reverse()));
    expect(cacheVersion(a)).not.toBe(cacheVersion([{ path: "a", hash: "1" }, { path: "b", hash: "3" }]));
    expect(cacheVersion(a)).toMatch(/^[0-9a-f]{12}$/);
  });
  it("el service worker es JavaScript válido, incluye la lista y borra cachés antiguas", () => {
    const src = serviceWorkerSource("abc123", ["index.html", "a b.js"]);
    expect(() => new Function(src)).not.toThrow();
    expect(src).toContain('"respira-abc123"'); expect(src).toContain('"a b.js"'); expect(src).toContain("caches.delete");
    expect(src).toContain("ignoreVary: true"); // los servidores que envían «Vary: Origin» no deben provocar fallos sin conexión
    expect(src).toContain("new URL(req.url).origin !== location.origin"); // no toca peticiones de otros sitios
  });
});
