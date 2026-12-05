import { describe, expect, it } from "vitest";
import { TIMINGS, phaseAt } from "../../src/domain/breathing";
import { RAINBOW_COLORS, SQUARE, balloonState, flowerState, rainbowState, squareState } from "../../src/domain/shapes";
import { ROUND_CYCLE, roundLabel } from "../../src/domain/rounds";

const sq = TIMINGS.square, fl = TIMINGS.flower, rb = TIMINGS.rainbow;

describe("cuadrado", () => {
  it("parado: sin trazo y en la esquina inicial", () => expect(squareState(phaseAt(sq, 0), false)).toEqual({ lit: [], dot: SQUARE[0] }));
  it("recorre un lado por fase", () => {
    expect(squareState(phaseAt(sq, 2), true).dot).toEqual([40, 100]);   // mitad de subida
    expect(squareState(phaseAt(sq, 6), true).dot).toEqual([100, 40]);   // mitad de la pausa 1
    expect(squareState(phaseAt(sq, 10), true).dot).toEqual([160, 100]); // mitad de bajada
    expect(squareState(phaseAt(sq, 14), true).dot).toEqual([100, 160]); // mitad de la pausa 2
  });
  it("el trazo crece con los lados completados", () => {
    expect(squareState(phaseAt(sq, 2), true).lit).toHaveLength(2);
    expect(squareState(phaseAt(sq, 14), true).lit).toHaveLength(5);
  });
});

describe("flor y globo", () => {
  it("la flor crece al inhalar y se encoge al exhalar", () => {
    expect(flowerState(phaseAt(fl, 0), true).scale).toBeCloseTo(0.3);
    expect(flowerState(phaseAt(fl, 3.999), true).scale).toBeCloseTo(1, 1);
    expect(flowerState(phaseAt(fl, 7.999), true).scale).toBeCloseTo(0.3, 1);
  });
  it("la flor gira a un lado distinto en cada vuelta", () => {
    expect(Math.sign(flowerState(phaseAt(fl, 2), true).rotate)).toBe(-1);
    expect(Math.sign(flowerState(phaseAt(fl, 10), true).rotate)).toBe(1);
  });
  it("sin empezar, la flor está pequeña y quieta", () => expect(flowerState(phaseAt(fl, 0), false)).toEqual({ scale: 0.3, rotate: -0 }));
  it("el globo se infla desde el suelo y conserva la proporción", () => {
    const small = balloonState(phaseAt(fl, 0), true), big = balloonState(phaseAt(fl, 3.999), true);
    expect(big.h).toBeGreaterThan(small.h);
    expect(small.y + small.h).toBeCloseTo(188); expect(big.y + big.h).toBeCloseTo(188);
    expect(big.w / big.h).toBeCloseTo(0.566);
  });
});

describe("arco iris", () => {
  it("siete colores y una banda por vuelta", () => {
    expect(RAINBOW_COLORS).toHaveLength(7);
    const v1 = rainbowState(phaseAt(rb, 8 + 4), true); // vuelta 2, al final de inhalar
    expect(v1.bands[0]).toBe(1); expect(v1.bands[1]).toBeCloseTo(1); expect(v1.bands[2]).toBe(0);
    expect(v1.color).toBe(RAINBOW_COLORS[1]);
  });
  it("el corazón late: crece al inhalar y se recoge al exhalar", () => {
    expect(rainbowState(phaseAt(rb, 0), true).heart.opacity).toBeCloseTo(0.25);
    expect(rainbowState(phaseAt(rb, 3.999), true).heart.opacity).toBeCloseTo(1, 1);
    expect(rainbowState(phaseAt(rb, 7.999), true).heart.opacity).toBeCloseTo(0.25, 1);
  });
  it("las ondas solo aparecen al exhalar", () => {
    expect(rainbowState(phaseAt(rb, 2), true).ripples.every((r) => r.opacity === 0)).toBe(true);
    expect(rainbowState(phaseAt(rb, 6), true).ripples.some((r) => r.opacity > 0)).toBe(true);
  });
  it("tras siete vueltas empieza otra vez", () => {
    expect(rainbowState(phaseAt(rb, 8 * 7), true).bands.every((b) => b === 0)).toBe(true);
  });
});

describe("contador de vueltas", () => {
  it("estrella y dedos: 1..5; arco iris: 1..7; el resto sigue contando", () => {
    expect([0, 4, 5].map((c) => roundLabel("star", c).n)).toEqual([1, 5, 1]);
    expect([0, 6, 7].map((c) => roundLabel("rainbow", c).n)).toEqual([1, 7, 1]);
    expect(roundLabel("fingers", 7)).toEqual({ n: 3, index: 2 });
    expect(roundLabel("square", 12).n).toBe(13);
    expect(ROUND_CYCLE.lion).toBeUndefined();
  });
  it("entradas raras no rompen", () => { expect(roundLabel("star", -3).n).toBe(1); expect(roundLabel("star", NaN).n).toBe(1); });
});
