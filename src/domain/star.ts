import type { Phase } from "./breathing";

export type Pt = readonly [number, number];
const pt = (rad: number, deg: number): Pt => { const r = (deg * Math.PI) / 180; return [100 + rad * Math.cos(r), 108 + rad * Math.sin(r)]; };

/** 10 vértices alternos (punta, valle) de una estrella de 5 puntas en un lienzo 200×200. */
export const STAR_VERTICES: readonly Pt[] = Array.from({ length: 5 }, (_, k) => [pt(86, -90 + 72 * k), pt(38, -54 + 72 * k)] as const).flat();

const lerp = (a: Pt, b: Pt, p: number): Pt => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
const V = (i: number): Pt => STAR_VERTICES[((i % 10) + 10) % 10]!;

export interface StarState { lit: readonly Pt[]; dot: Pt; complete: boolean }

/** Qué trazo está iluminado en cada instante: cada respiración recorre una punta (sube al inhalar, baja al exhalar). */
export function starState(ph: Phase, started: boolean): StarState {
  if (!started) return { lit: [], dot: V(9), complete: false };
  const cy = ph.cycle % 5;
  const lit: Pt[] = [];
  for (let j = 0; j < cy; j++) lit.push(V(2 * j + 9), V(2 * j), V(2 * j + 1));
  const s = V(2 * cy + 9), tip = V(2 * cy), end = V(2 * cy + 1);
  let dot: Pt;
  if (ph.key === "in") { dot = lerp(s, tip, ph.p); lit.push(s, dot); }
  else if (ph.key === "h1") { dot = tip; lit.push(s, tip); }
  else if (ph.key === "out") { dot = lerp(tip, end, ph.p); lit.push(s, tip, dot); }
  else { dot = end; lit.push(s, tip, end); }
  return { lit, dot, complete: cy === 4 && ph.key === "h2" };
}
