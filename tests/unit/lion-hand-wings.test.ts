import { describe, expect, it } from "vitest";
import { TIMINGS, phaseAt } from "../../src/domain/breathing";
import { HAND_FINGERS, fingersState } from "../../src/domain/hand";
import { lionState, wingsState } from "../../src/domain/shapes";

const t = TIMINGS.lion; // 4 + 4

describe("león", () => {
  it("al inhalar crece y no ruge", () => {
    const a = lionState(phaseAt(t, 0), true), b = lionState(phaseAt(t, 3.99), true);
    expect(a.scale).toBeCloseTo(0.72); expect(b.scale).toBeGreaterThan(0.99);
    expect(b.roar).toBe(0); expect(b.waves).toEqual([0, 0, 0]);
  });
  it("al exhalar ruge: boca abierta, tiembla y salen ondas", () => {
    const m = lionState(phaseAt(t, 4 + 2), true);
    expect(m.roar).toBe(1); expect(m.waves[0]).toBeGreaterThan(0); expect(m.waves[2]).toBeGreaterThan(0);
    expect(Math.abs(m.shake)).toBeGreaterThan(0);
  });
  it("cierra la boca antes de terminar de exhalar", () => {
    expect(lionState(phaseAt(t, 4 + 3.99), true).roar).toBeLessThan(0.2);
  });
  it("parado: pequeño y callado", () => {
    expect(lionState(phaseAt(t, 0), false)).toMatchObject({ scale: 0.72, roar: 0, shake: 0 });
  });
  it("todos los valores están acotados", () => {
    for (let x = 0; x < 40; x += 0.13) { const s = lionState(phaseAt(t, x), true); expect(s.roar).toBeLessThanOrEqual(1); s.waves.forEach((w) => { expect(w).toBeGreaterThanOrEqual(0); expect(w).toBeLessThanOrEqual(1); }); }
  });
});

describe("dedos", () => {
  const f = TIMINGS.fingers; // 4 + 2 + 4
  it("cinco dedos, pulgar primero", () => { expect(HAND_FINGERS).toHaveLength(5); expect(HAND_FINGERS[0]!.tip[0]).toBeLessThan(HAND_FINGERS[1]!.tip[0]); expect(HAND_FINGERS[4]!.tip[0]).toBeGreaterThan(150); });
  it("parado: nada iluminado y sin punto", () => {
    const s = fingersState(phaseAt(f, 0), false);
    expect(s.lines.every((l) => l.progress === 0 && l.opacity === 0)).toBe(true); expect(s.dotVisible).toBe(false);
  });
  it("la vuelta 1 ilumina el pulgar; la 2 deja el pulgar atenuado y sigue con el índice", () => {
    const a = fingersState(phaseAt(f, 2), true);
    expect(a.lines[0]!.progress).toBeGreaterThan(0.3); expect(a.lines[1]!.progress).toBe(0);
    const b = fingersState(phaseAt(f, 10 + 2), true);
    expect(b.lines[0]).toEqual({ progress: 1, opacity: 0.35 }); expect(b.lines[1]!.progress).toBeGreaterThan(0);
  });
  it("el punto va de la base a la punta y en la pausa se queda arriba", () => {
    const base = HAND_FINGERS[0]!.base, tip = HAND_FINGERS[0]!.tip;
    expect(fingersState(phaseAt(f, 0), true).dot).toEqual(base);
    expect(fingersState(phaseAt(f, 5), true).dot).toEqual(tip);
  });
  it("tras el meñique vuelve al pulgar", () => {
    expect(fingersState(phaseAt(f, 10 * 5 + 1), true).lines[4]!.progress).toBe(0);
  });
});

describe("alas", () => {
  const w = TIMINGS.wings;
  it("empieza en montaña (pose 0) y al subir los brazos termina en la pose 2", () => {
    expect(wingsState(phaseAt(w, 0), true).poses).toEqual([1, 0, 0]);
    const top = wingsState(phaseAt(w, 4 + 1), true).poses;
    expect(top[2]).toBe(1); expect(top[0]).toBe(0);
  });
  it("a mitad hay pájaro con alas abiertas", () => {
    const mid = wingsState(phaseAt(w, 2), true);
    expect(mid.poses[1]).toBeGreaterThan(0.5); expect(mid.wingOpacity).toBeCloseTo(0.65, 1);
  });
  it("las opacidades de las poses suman 1", () => {
    for (let x = 0; x < 30; x += 0.21) { const p = wingsState(phaseAt(w, x), true).poses; expect(p[0] + p[1] + p[2]).toBeCloseTo(1); }
  });
});
