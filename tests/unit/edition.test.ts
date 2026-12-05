import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isPremiumAudio } from "../../tools/trial";
import { ACTIVITIES } from "../../src/data/activities";
import { FREE_IDS, TRIAL_WEEK, suggestedWeek } from "../../src/data/edition";
import { en } from "../../src/data/i18n/en";
import { es } from "../../src/data/i18n/es";
import { isUnlocked, parseBuyUrl } from "../../src/domain/entitlements";

describe("derechos de la edición", () => {
  it("la completa abre todo y la de prueba solo lo gratuito", () => {
    for (const a of ACTIVITIES) {
      expect(isUnlocked(a.id, "full", FREE_IDS)).toBe(true);
      expect(isUnlocked(a.id, "trial", FREE_IDS)).toBe(FREE_IDS.includes(a.id));
    }
    expect(isUnlocked("mon:lion", "trial", FREE_IDS, true)).toBe(true);
  });
  it("hay exactamente una gratis por día y existen en el catálogo", () => {
    expect(FREE_IDS).toHaveLength(5);
    for (const d of [1, 2, 3, 4, 5]) expect(ACTIVITIES.filter((a) => a.day === d && FREE_IDS.includes(a.id))).toHaveLength(1);
    expect(Object.values(TRIAL_WEEK).flat().sort()).toEqual([...FREE_IDS].sort());
    expect(suggestedWeek("trial")).toBe(TRIAL_WEEK);
  });
  it("el enlace de compra solo admite https sin credenciales", () => {
    expect(parseBuyUrl("https://tienda.example/pack")).toBe("https://tienda.example/pack");
    for (const bad of ["http://x.example", "javascript:alert(1)", "https://user:pw@x.example", "", "no es url", null, 5, "https://x.example/" + "a".repeat(400)]) expect(parseBuyUrl(bad)).toBeNull();
  });
  it("textos de la prueba en ambos idiomas, con las mismas variables", () => {
    expect(es.trial.perks).toHaveLength(en.trial.perks.length);
    for (const k of ["bannerText", "lockedBody"] as const) expect(es.trial[k].match(/\{\w+\}/g)?.sort()).toEqual(en.trial[k].match(/\{\w+\}/g)?.sort());
  });
});

describe("poda de audios en la edición de prueba", () => {
  it("quita las locuciones de pack completo y conserva las gratuitas y las comunes", () => {
    for (const f of ["audio/es/tensa_01.mp3", "audio/en/mariposa_11.mp3", "audio/es/semaforo_red_3.mp3", "audio\\es\\viento_07.mp3"]) expect(isPremiumAudio(f), f).toBe(true);
    for (const f of ["audio/es/nube_01.mp3", "audio/es/semilla_03.mp3", "audio/es/yogui_tree.mp3", "audio/es/yogui_prefix.mp3", "audio/es/breath/in.mp3", "img/star.webp", "index.html"]) expect(isPremiumAudio(f), f).toBe(false);
  });
  it("todo audio de una actividad de pack tiene prefijo premium y ninguna gratuita lo tiene", () => {
    for (const id of FREE_IDS) { const v = ACTIVITIES.find((a) => a.id === id)!.variant; expect(isPremiumAudio(`audio/es/${v}_01.mp3`)).toBe(false); }
    expect(existsSync("public/audio/es/tensa_01.mp3")).toBe(true);
  });
});
