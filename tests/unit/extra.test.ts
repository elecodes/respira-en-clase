import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "../../src/data/activities";
import { GUIDED, GUIDED_IDS, PENDING_IMAGES, SEMAFORO_POSES } from "../../src/data/extra";
import { en } from "../../src/data/i18n/en";
import { es } from "../../src/data/i18n/es";
import { nextTurn, type Turn } from "../../src/domain/semaforo";
import { MAX_NOTES, MAX_NOTE_CHARS, cleanNote, parseNotes } from "../../src/infra/gratitude";

type Guided = { steps: string[]; names?: string[] };

describe("lecciones guiadas añadidas", () => {
  for (const id of GUIDED_IDS) {
    it(`${id}: textos, tiempos, nombres, imágenes y audios coinciden`, () => {
      const cfg = GUIDED[id]!;
      for (const [lang, m] of [["es", es], ["en", en]] as const) {
        const t = (m.extra as unknown as Record<string, Guided>)[id]!;
        expect(t.steps, `${lang} pasos`).toHaveLength(cfg.minSecs.length);
        if (t.names) expect(t.names, `${lang} nombres`).toHaveLength(cfg.minSecs.length);
        for (let i = 1; i <= cfg.minSecs.length; i++) expect(existsSync(`public/audio/${lang}/${id}_${String(i).padStart(2, "0")}.mp3`), `${lang} ${id}_${i}`).toBe(true);
      }
      if (cfg.poses) { expect(cfg.poses).toHaveLength(cfg.minSecs.length); for (const p of cfg.poses) if (p && !PENDING_IMAGES.includes(p)) expect(existsSync(`public/img/${p}.webp`), p).toBe(true); }
      for (const p of [...(cfg.alt ?? []), ...(cfg.top ?? [])]) if (p) expect(existsSync(`public/img/${p}.webp`), `alt/top ${p}`).toBe(true);
      if (cfg.emoji) expect(cfg.emoji).toHaveLength(cfg.minSecs.length);
      if (cfg.zones) expect(cfg.zones).toHaveLength(cfg.minSecs.length);
    });
  }
  it("las 8 actividades nuevas están en el catálogo, con título en ambos idiomas", () => {
    const ids = ["tue:tensa", "tue:tesoro", "tue:estrella", "tue:globo", "tue:ciclo", "fri:nombre", "fri:drum", "thu:lluvia", "thu:saludoluna", "thu:sabor", "wed:escucha", "wed:palma", "wed:sentidos", "wed:felices", "fri:poderes", "fri:pelota", "fri:compra", "fri:obstaculos", "fri:stop", "tue:casa", "wed:botella", "wed:gratitud", "thu:mariposa", "thu:barco", "fri:semaforo", "fri:viento"];
    for (const id of ids) {
      const a = ACTIVITIES.find((x) => x.id === id)!;
      expect(a, id).toBeTruthy();
      for (const m of [es, en]) expect((m.extra as Record<string, { title: string }>)[a.variant]?.title, id).toBeTruthy();
    }
  });
  it("semáforo: audio de cada luz y postura", () => {
    for (const l of ["es", "en"]) {
      for (const k of ["green", "yellow"]) expect(existsSync(`public/audio/${l}/semaforo_${k}.mp3`)).toBe(true);
      for (let i = 0; i < SEMAFORO_POSES; i++) expect(existsSync(`public/audio/${l}/semaforo_red_${i}.mp3`)).toBe(true);
    }
    expect(es.extra.semaforo.poseWord).toHaveLength(SEMAFORO_POSES); expect(en.extra.semaforo.poseWord).toHaveLength(SEMAFORO_POSES);
  });
});

describe("semáforo", () => {
  it("nunca repite la luz y la postura roja cambia", () => {
    let t: Turn | null = null, last = -1, lastRed = -2;
    for (let n = 0; n < 300; n++) {
      const nt = nextTurn(t, last, Math.random, SEMAFORO_POSES);
      expect(nt.light).not.toBe(t?.light);
      if (nt.light === "red") { expect(nt.pose).not.toBeNull(); expect(nt.pose).not.toBe(lastRed); lastRed = nt.pose!; last = nt.pose!; } else expect(nt.pose).toBeNull();
      t = nt;
    }
  });
});

describe("bote de gratitud", () => {
  it("limpia espacios y recorta", () => {
    expect(cleanNote("  hola   mundo ")).toBe("hola mundo");
    expect(cleanNote("   ")).toBeNull();
    expect(cleanNote("a".repeat(500))).toHaveLength(MAX_NOTE_CHARS);
  });
  it("lo guardado se valida: solo textos, acotado y sin romper con basura", () => {
    expect(parseNotes(null)).toEqual([]);
    expect(parseNotes("no es json")).toEqual([]);
    expect(parseNotes('{"a":1}')).toEqual([]);
    expect(parseNotes('["mamá", 3, null, "  ", "<img src=x onerror=alert(1)>"]')).toEqual(["mamá", "<img src=x onerror=alert(1)>"]);
    expect(parseNotes(JSON.stringify(Array.from({ length: 200 }, (_, i) => `n${i}`)))).toHaveLength(MAX_NOTES);
    expect(parseNotes("[" + '"x",'.repeat(10000) + '"y"]')).toEqual([]);
  });
});
