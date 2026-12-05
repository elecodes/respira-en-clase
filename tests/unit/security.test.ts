import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const html = readFileSync("index.html", "utf8");
const headers = readFileSync("public/_headers", "utf8");
const metaCsp = /http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(html)?.[1] ?? "";
const headerCsp = /Content-Security-Policy:\s*(.+)/.exec(headers)?.[1]?.trim() ?? "";
const directives = (csp: string) => new Map(csp.split(";").map((d) => d.trim()).filter(Boolean).map((d) => { const [k, ...v] = d.split(/\s+/); return [k as string, v.join(" ")] as const; }));

describe("CSP", () => {
  it("existe en la meta y en las cabeceras", () => {
    expect(metaCsp).not.toBe("");
    expect(headerCsp).not.toBe("");
  });
  it("la meta y las cabeceras coinciden (las cabeceras solo añaden frame-ancestors)", () => {
    const m = directives(metaCsp), h = directives(headerCsp);
    for (const [k, v] of m) expect(h.get(k), k).toBe(v);
    expect([...h.keys()].filter((k) => !m.has(k))).toEqual(["frame-ancestors"]);
  });
  it("no permite scripts inline, eval ni orígenes externos", () => {
    for (const csp of [metaCsp, headerCsp]) {
      const d = directives(csp);
      expect(d.get("script-src")).toBe("'self'");
      expect(d.get("object-src")).toBe("'none'");
      expect(d.get("base-uri")).toBe("'none'");
      expect(csp).not.toMatch(/unsafe-eval|https?:|\*/);
    }
  });
  it("las cabeceras fijan nosniff, referrer y frame-ancestors", () => {
    expect(headers).toMatch(/X-Content-Type-Options:\s*nosniff/);
    expect(headers).toMatch(/Referrer-Policy:\s*no-referrer/);
    expect(headerCsp).toContain("frame-ancestors 'none'");
  });
});
