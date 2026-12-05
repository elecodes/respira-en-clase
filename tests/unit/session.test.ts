import { describe, expect, it } from "vitest";
import { TIMINGS } from "../../src/domain/breathing";
import { adjust, elapsed, newSession, pause, reset, start, toggle, view } from "../../src/domain/session";
import { STAR_VERTICES, starState } from "../../src/domain/star";
import { phaseAt } from "../../src/domain/breathing";

describe("sesión", () => {
  it("empieza parada y en 'ready'", () => {
    const s = newSession("star");
    expect(view(s, 5000)).toMatchObject({ word: "ready", count: "", round: 0 });
  });
  it("el tiempo solo corre mientras está en marcha", () => {
    let s = start(newSession("star"), 1000);
    expect(elapsed(s, 3000)).toBe(2);
    s = pause(s, 3000);
    expect(elapsed(s, 99999)).toBe(2);
    s = start(s, 10000);
    expect(elapsed(s, 11000)).toBe(3);
  });
  it("start sobre una sesión en marcha no la reinicia; pause sobre una parada tampoco", () => {
    const s = start(newSession("star"), 0);
    expect(start(s, 5000)).toBe(s);
    const p = pause(s, 1000);
    expect(pause(p, 2000)).toBe(p);
  });
  it("la estrella: inhalar 4 s con cuenta atrás", () => {
    const s = start(newSession("star"), 0);
    expect(view(s, 0)).toMatchObject({ word: "inhale", count: "4", round: 1 });
    expect(view(s, 3100)).toMatchObject({ word: "inhale", count: "1" });
    expect(view(s, 4000)).toMatchObject({ word: "exhale" });
    expect(view(s, 8500)).toMatchObject({ word: "hold" });
    expect(view(s, 10000)).toMatchObject({ word: "inhale", round: 2 });
  });
  it("reiniciar vuelve al principio y conserva los tiempos ajustados", () => {
    const a = adjust(newSession("star"), "in", 2);
    const r = reset(start(a, 0));
    expect(r.started).toBe(false); expect(r.timing.in).toBe(6);
  });
  it("ajustar respeta límites: 1..10 y pausa mínima", () => {
    let s = newSession("square");
    for (let i = 0; i < 20; i++) s = adjust(s, "in", 1);
    expect(s.timing.in).toBe(10);
    for (let i = 0; i < 20; i++) s = adjust(s, "in", -1);
    expect(s.timing.in).toBe(1);
    for (let i = 0; i < 20; i++) s = adjust(s, "h1", -1);
    expect(s.timing.h1).toBe(1); // cuadrado: pausa mínima 1
    expect(adjust(newSession("star"), "h1", -1).timing.h1).toBe(0);
  });
  it("no muta el estado anterior", () => {
    const s = newSession("star"); const t = toggle(s, 0);
    expect(s.running).toBe(false); expect(t.running).toBe(true);
  });
  it("las actividades temporizadas terminan", () => {
    const s = start(newSession("bell"), 0);
    expect(view(s, 15000).finished).toBe(false);
    expect(view(s, 16000).finished).toBe(true);
  });
});

describe("estrella", () => {
  const T = TIMINGS.star;
  it("10 vértices y sin empezar no hay trazo", () => {
    expect(STAR_VERTICES).toHaveLength(10);
    expect(starState(phaseAt(T, 0), false)).toMatchObject({ lit: [], complete: false });
  });
  it("al inhalar el punto sube hacia la punta; al terminar la punta está encendida", () => {
    const tip = STAR_VERTICES[0]!;
    expect(starState(phaseAt(T, 4), true).dot).toEqual(STAR_VERTICES[0]); // fin de inhalar = punta
    const mid = starState(phaseAt(T, 2), true).dot;
    expect(mid[1]).toBeGreaterThan(tip[1]);
  });
  it("completa solo en la pausa de la quinta punta", () => {
    expect(starState(phaseAt(T, 4 * 10 + 8.5), true).complete).toBe(true);
    expect(starState(phaseAt(T, 8.5), true).complete).toBe(false);
  });
  it("tras cinco puntas vuelve a empezar", () => {
    expect(starState(phaseAt(T, 50), true).lit.length).toBe(starState(phaseAt(T, 0), true).lit.length);
  });
});
