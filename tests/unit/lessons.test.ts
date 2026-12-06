import { describe, expect, it } from "vitest";
import { NUBE_FRAMES, NUBE_PAUSE_SECS, SEMILLA_POSES, SEMILLA_SWAP, YOGUI_COLORS, YOGUI_POSES, YOGUI_VARIANTS } from "../../src/data/lessons";
import { es } from "../../src/data/i18n/es";
import { en } from "../../src/data/i18n/en";
import { advanceLesson, dotState, gotoLesson, newLesson, semillaStage, toggleLesson, waitAfter } from "../../src/domain/lesson";
import { cleanWhisper, nextPose, saysThis, shortPose } from "../../src/domain/yogui";
import { existsSync } from "node:fs";

describe("datos de las lecciones", () => {
  it("coinciden en número: textos, tiempos, escenas, posturas y audios", () => {
    for (const m of [es, en]) { expect(m.lessons.nube).toHaveLength(12); expect(m.lessons.semilla).toHaveLength(8); expect(m.lessons.yogui).toHaveLength(12); expect(m.days.friRoundText).toHaveLength(4); }
    expect(NUBE_PAUSE_SECS).toHaveLength(12); expect(NUBE_FRAMES).toHaveLength(12);
    expect(SEMILLA_POSES).toHaveLength(8); expect(YOGUI_POSES).toHaveLength(12); expect(YOGUI_COLORS).toHaveLength(12);
  });
  it("hay un mp3 por frase e idioma", () => {
    for (const l of ["es", "en"]) {
      for (let i = 1; i <= 12; i++) expect(existsSync(`public/audio/${l}/nube_${String(i).padStart(2, "0")}.mp3`)).toBe(true);
      for (let i = 1; i <= 8; i++) expect(existsSync(`public/audio/${l}/semilla_0${i}.mp3`)).toBe(true);
      for (const p of YOGUI_POSES) expect(existsSync(`public/audio/${l}/yogui_${p}.mp3`), p).toBe(true);
      expect(existsSync(`public/audio/${l}/yogui_prefix.mp3`)).toBe(true);
      for (let i = 1; i <= 4; i++) expect(existsSync(`public/audio/${l}/yogui_cierre_0${i}.mp3`), `cierre ${i}`).toBe(true);
    }
  });
  it("cada postura tiene imagen", () => { for (const p of [...YOGUI_POSES, ...SEMILLA_POSES, ...Object.values(YOGUI_VARIANTS).flat(), ...Object.values(SEMILLA_SWAP), "rest", "pocket"]) expect(existsSync(`public/img/${p}.webp`), p).toBe(true); });
});

describe("reproductor de lecciones", () => {
  it("empieza parado en el paso 0", () => expect(newLesson()).toEqual({ i: 0, playing: false, done: false }));
  it("reproducir, avanzar y terminar", () => {
    let s = toggleLesson(newLesson()); expect(s.playing).toBe(true);
    for (let k = 0; k < 7; k++) s = advanceLesson(s, 8);
    expect(s).toMatchObject({ i: 7, playing: true, done: false });
    s = advanceLesson(s, 8); expect(s).toMatchObject({ playing: false, done: true });
  });
  it("pausar congela y 'otra vez' reinicia", () => {
    let s = advanceLesson(toggleLesson(newLesson()), 8); s = toggleLesson(s);
    expect(s).toMatchObject({ i: 1, playing: false });
    expect(advanceLesson(s, 8)).toBe(s); // en pausa no avanza (el temporizador pudo llegar tarde)
    const done = { i: 7, playing: false, done: true };
    expect(toggleLesson(done)).toEqual({ i: 0, playing: true, done: false });
  });
  it("saltar respeta límites y conserva si estaba reproduciendo", () => {
    expect(gotoLesson(newLesson(), -5, 8).i).toBe(0); expect(gotoLesson(newLesson(), 99, 8).i).toBe(7); expect(gotoLesson(newLesson(), NaN, 8).i).toBe(0);
    expect(gotoLesson({ i: 3, playing: true, done: false }, 4, 8).playing).toBe(true);
  });
  it("puntos y esperas", () => {
    expect([0, 1, 2].map((k) => dotState(k, 1))).toEqual(["done", "cur", "todo"]);
    expect(waitAfter(22, 5000)).toBe(17000); expect(waitAfter(22, 30000)).toBe(2000);
  });
  it("etapas del árbol", () => {
    expect(semillaStage(0)).toMatchObject({ seed: true, can: true, rain: true, big: false });
    expect(semillaStage(2)).toMatchObject({ sprout: true, seed: false }); expect(semillaStage(3).sapling).toBe(true);
    expect(semillaStage(5)).toMatchObject({ big: true, wind: true, fall: false }); expect(semillaStage(6).fall).toBe(true);
  });
});

describe("Yogui dice", () => {
  it("nunca repite la anterior", () => {
    for (let last = 0; last < 12; last++) for (const r of [0, 0.1, 0.5, 0.99]) expect(nextPose(last, () => r)).not.toBe(last);
    for (let n = 0; n < 500; n++) expect(nextPose(3, Math.random)).not.toBe(3);
  });
  it("dentro de rango", () => { for (let n = 0; n < 200; n++) { const p = nextPose(-1, Math.random); expect(p).toBeGreaterThanOrEqual(0); expect(p).toBeLessThan(12); } });
  it("la trampa solo actúa si está activada", () => {
    expect(saysThis(false, () => 0)).toBe(true); expect(saysThis(true, () => 0.1)).toBe(false); expect(saysThis(true, () => 0.9)).toBe(true);
    expect(saysThis(true, () => 0.99, 3)).toBe(false); expect(saysThis(true, () => 0.99, 2)).toBe(true); expect(saysThis(false, () => 0, 9)).toBe(true);
  });
  it("frase del amigo", () => {
    expect(cleanWhisper("   ")).toBeNull(); expect(cleanWhisper("  hola ")).toBe("hola"); expect(cleanWhisper("x".repeat(300))).toHaveLength(200);
  });
  it("nombres cortos", () => { expect(shortPose("Postura de la montaña")).toBe("montaña"); expect(shortPose("Postura del árbol")).toBe("árbol"); expect(shortPose("Guerrero dos")).toBe("Guerrero dos"); });
});
