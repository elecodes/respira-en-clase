import { describe, expect, it } from "vitest";
import { TIMINGS } from "../../src/domain/breathing";
import { MANTRA_FINGERS, MANTRA_REST, mantraState } from "../../src/domain/hand";
import { newSession, start, view } from "../../src/domain/session";
import { bellState, countState } from "../../src/domain/shapes";
import { SPEECH_START, nextSpeech } from "../../src/domain/speech";
import { phaseAt } from "../../src/domain/breathing";

const run = (kind: "star" | "mantra" | "count", times: number[], count = false, mantraIx = 0) => {
  const s = start(newSession(kind), 0);
  let st = SPEECH_START; const said: string[] = [];
  for (const ms of times) { const r = nextSpeech(st, kind, view(s, ms), { count, mantraIx }); st = r.state; if (r.say) said.push(r.say.clip); }
  return said;
};

describe("voz: cuándo hablar", () => {
  it("dice inhala/pausa/exhala una sola vez por fase", () => {
    const t: number[] = []; for (let ms = 0; ms < 11000; ms += 100) t.push(ms);
    expect(run("star", t)).toEqual(["in", "out", "hold", "in"]);
  });
  it("con 'decir segundos' cuenta 2,3,4 dentro de la fase", () => {
    const t: number[] = []; for (let ms = 0; ms < 4000; ms += 100) t.push(ms);
    expect(run("star", t, true)).toEqual(["in", "n2", "n3", "n4"]);
  });
  it("no repite aunque se llame muchas veces en el mismo instante", () => {
    expect(run("star", [0, 0, 0, 10, 20])).toEqual(["in"]);
  });
  it("sin empezar no habla; contando y campana tampoco", () => {
    const r = nextSpeech(SPEECH_START, "star", view(newSession("star"), 0), { count: false, mantraIx: 0 });
    expect(r.say).toBeNull();
    expect(run("count", [0, 5000, 30000])).toEqual([]);
  });
  it("mantra: una sílaba por cuarto de la inhalación, con el mantra elegido", () => {
    const t: number[] = []; for (let ms = 0; ms < 4800; ms += 50) t.push(ms);
    expect(run("mantra", t, false, 1)).toEqual(["m1_0", "m1_1", "m1_2", "m1_3"]);
  });
});

describe("mantra: la mano", () => {
  const T = TIMINGS.mantra, ES = [4, 3, 2, 1], EN = [1, 2, 3, 4];
  it("parado: pulgar en reposo y nada iluminado", () => {
    expect(mantraState(phaseAt(T, 0), false, false, ES)).toEqual({ on: [0, 0, 0, 0], dot: MANTRA_REST, unit: -1, finger: 0, reach: 0 });
  });
  it("en español la primera sílaba toca el meñique; en inglés el índice", () => {
    const es = mantraState(phaseAt(T, 0.6), true, false, ES), en = mantraState(phaseAt(T, 0.6), true, false, EN);
    expect(es.on[3]).toBeGreaterThan(0); expect(es.on[0]).toBe(0);
    expect(en.on[0]).toBeGreaterThan(0); expect(en.on[3]).toBe(0);
  });
  it("el pulgar llega a la punta del dedo y los anteriores quedan atenuados", () => {
    const tipPinky = MANTRA_FINGERS[3]!.tip;
    const m = mantraState({ key: "in", p: 0.25 * 0.5, cycle: 0, remain: 1, dur: 4.8 }, true, false, ES);
    expect(m.dot).toEqual(tipPinky);
    const second = mantraState(phaseAt(T, 1.2 + 0.8), true, false, ES);
    expect(second.on[3]).toBe(0.4); expect(second.on[2]).toBeGreaterThan(0.4 - 1e-9);
  });
  it("en la pausa los cuatro dedos quedan a 0.4 y al terminar a 0.7", () => {
    expect(mantraState(phaseAt(T, 4.8 + 0.5), true, false, ES).on).toEqual([0.4, 0.4, 0.4, 0.4]);
    expect(mantraState(phaseAt(T, 0), true, true, ES).on).toEqual([0.7, 0.7, 0.7, 0.7]);
  });
});

describe("contando y campana", () => {
  it("el anillo se llena con el tiempo y ✓ al terminar", () => {
    expect(countState(0, false, false).ring).toBe(0);
    expect(countState(30, true, false).ring).toBeCloseTo(0.5);
    expect(countState(60, true, true)).toMatchObject({ ring: 1, check: true, coreOpacity: 1 });
  });
  it("la campana vibra al principio y se apaga", () => {
    const a = bellState(0.4, true, false), z = bellState(15.9, true, false);
    expect(Math.max(...a.waves)).toBeGreaterThan(0.3); expect(Math.max(...z.waves)).toBeLessThan(0.02);
    expect(bellState(16, true, true)).toMatchObject({ rotate: 0, opacity: 0.6 });
    expect(a.waves).toHaveLength(6);
  });
});

describe("sesión temporizada", () => {
  it("al terminar la vista queda quieta y limitada al total", () => {
    const s = start(newSession("count"), 0);
    expect(view(s, 90000)).toMatchObject({ finished: true, t: 60 });
    expect(view(s, 30000)).toMatchObject({ finished: false, t: 30 });
  });
});
