import { describe, expect, it } from "vitest";
import { BREATH_KINDS, MIN_HOLD, TIMED, TIMINGS, cycleLength, ease, fingerForCycle, isTimed, level, mantraFingerOrder, phaseAt } from "../../src/domain/breathing";

describe("phaseAt", () => {
  const sq = TIMINGS.square; // 4-4-4-4
  it("recorre las cuatro fases del cuadrado", () => {
    expect(phaseAt(sq, 0)).toMatchObject({ key: "in", p: 0, cycle: 0 });
    expect(phaseAt(sq, 2)).toMatchObject({ key: "in", p: 0.5, remain: 2 });
    expect(phaseAt(sq, 4).key).toBe("h1");
    expect(phaseAt(sq, 8).key).toBe("out");
    expect(phaseAt(sq, 12).key).toBe("h2");
    expect(phaseAt(sq, 16)).toMatchObject({ key: "in", cycle: 1, p: 0 });
  });
  it("salta las fases de 0 segundos (flor: 4+4)", () => {
    const f = TIMINGS.flower;
    expect(phaseAt(f, 4).key).toBe("out");
    expect(phaseAt(f, 8)).toMatchObject({ key: "in", cycle: 1 });
  });
  it("la estrella: pausa final de 2 s", () => {
    expect(phaseAt(TIMINGS.star, 8.5).key).toBe("h2");
    expect(cycleLength(TIMINGS.star)).toBe(10);
  });
  it("entradas raras no rompen", () => {
    expect(phaseAt(sq, -1).key).toBe("in");
    expect(phaseAt(sq, NaN).key).toBe("in");
    expect(phaseAt({ in: 0, h1: 0, out: 0, h2: 0 }, 5).remain).toBe(0);
  });
  it("el progreso siempre está entre 0 y 1", () => {
    for (const k of BREATH_KINDS) for (let t = 0; t < 130; t += 0.37) { const p = phaseAt(TIMINGS[k], t).p; expect(p).toBeGreaterThanOrEqual(0); expect(p).toBeLessThanOrEqual(1); }
  });
});

describe("level / ease", () => {
  it("sube al inhalar, se mantiene, baja al exhalar", () => {
    expect(level("in", 0)).toBe(0); expect(level("in", 1)).toBe(1);
    expect(level("h1", 0.3)).toBe(1);
    expect(level("out", 0)).toBe(1); expect(level("out", 1)).toBe(0);
    expect(level("h2", 0.5)).toBe(0);
  });
  it("ease es suave y monótona", () => {
    expect(ease(0)).toBe(0); expect(ease(1)).toBe(1); expect(ease(0.5)).toBe(0.5);
    expect(ease(0.25)).toBeLessThan(0.25);
  });
});

describe("catálogo", () => {
  it("todas las respiraciones tienen tiempos y pausa mínima", () => {
    for (const k of BREATH_KINDS) { expect(cycleLength(TIMINGS[k])).toBeGreaterThan(0); expect(MIN_HOLD[k]).toBeGreaterThanOrEqual(0); }
  });
  it("las temporizadas coinciden con su ciclo", () => {
    expect(TIMED.count).toBe(TIMINGS.count.in);
    expect(TIMED.bell).toBe(TIMINGS.bell.in);
    expect(isTimed("mantra")).toBe(true); expect(isTimed("star")).toBe(false);
  });
  it("el mantra: 10 repeticiones de 6,4 s = 64 s", () => {
    expect(cycleLength(TIMINGS.mantra) * 10).toBeCloseTo(64);
    expect(TIMED.mantra).toBe(64);
  });
});

describe("mantra y dedos", () => {
  it("en español empieza por el meñique", () => { expect(mantraFingerOrder("es")).toEqual([4, 3, 2, 1]); expect(mantraFingerOrder("en")).toEqual([1, 2, 3, 4]); });
  it("dedos: pulgar→meñique y vuelta a empezar", () => {
    expect([0, 1, 2, 3, 4, 5, 6].map(fingerForCycle)).toEqual([0, 1, 2, 3, 4, 0, 1]);
  });
});
