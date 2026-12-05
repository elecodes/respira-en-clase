import { describe, expect, it } from "vitest";
import { en } from "../../src/data/i18n/en";
import { es } from "../../src/data/i18n/es";
import { fmt, isLang, messages } from "../../src/data/i18n";
import { ACTIVITIES } from "../../src/data/activities";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

/** Aplana a rutas: "breath.desc.star", "breath.colors[3]"… */
function paths(v: Json, prefix = ""): Map<string, string> {
  const out = new Map<string, string>();
  if (typeof v === "string") out.set(prefix, v);
  else if (Array.isArray(v)) v.forEach((x, i) => paths(x, `${prefix}[${i}]`).forEach((s, k) => out.set(k, s)));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) paths(x, prefix ? `${prefix}.${k}` : k).forEach((s, p) => out.set(p, s));
  return out;
}
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
const P_ES = paths(es as unknown as Json), P_EN = paths(en as unknown as Json);

describe("i18n", () => {
  it("es y en tienen exactamente las mismas claves", () => {
    expect([...P_EN.keys()].sort()).toEqual([...P_ES.keys()].sort());
  });
  // Estas actividades no muestran contador de repetición, así que su texto vacío es intencionado.
  const MAY_BE_EMPTY = new Set(["breath.counter.count", "breath.counter.bell", "breath.counter.mantra"]);
  it("ningún texto está vacío salvo los permitidos", () => {
    for (const [k, v] of [...P_ES, ...P_EN]) if (!MAY_BE_EMPTY.has(k)) expect(v.trim(), k).not.toBe("");
  });
  it("los marcadores {x} coinciden entre idiomas", () => {
    for (const [k, v] of P_ES) expect(placeholders(P_EN.get(k) ?? ""), k).toBe(placeholders(v));
  });
  it("cada actividad del lunes tiene nombre en ambos idiomas", () => {
    for (const a of ACTIVITIES.filter((x) => x.kind === "breath")) {
      expect(messages("es").breath.tabs[a.variant as keyof typeof es.breath.tabs]).toBeTruthy();
      expect(messages("en").breath.tabs[a.variant as keyof typeof es.breath.tabs]).toBeTruthy();
    }
  });
  it("fmt sustituye marcadores y deja los desconocidos", () => {
    expect(fmt("Repetición {n} de 10", { n: 3 })).toBe("Repetición 3 de 10");
    expect(fmt("a {x}", {})).toBe("a {x}");
    expect(fmt("{n}", { n: "<b>x</b>" })).toBe("<b>x</b>");
  });
  it("isLang", () => { expect(isLang("es")).toBe(true); expect(isLang("fr")).toBe(false); expect(isLang(null)).toBe(false); });
});
