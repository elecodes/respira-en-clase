import { ease, level, type Phase } from "./breathing";
import type { Pt } from "./star";

/**
 * Mano abierta dibujada (img/hand_open.webp, lienzo 200×200, pulgar a la izquierda).
 * `base`/`tip`: línea que se ilumina sobre el dedo; `star`: estrella que hay justo encima de la yema. Pulgar → meñique.
 */
export interface FingerLine { base: Pt; tip: Pt; star: Pt; color: string; width: number }
export const HAND_FINGERS: readonly FingerLine[] = [
  { base: [66, 112], tip: [45, 97.5], star: [35.6, 91.6], color: "#E8647C", width: 15 },
  { base: [82.4, 73.6], tip: [72.3, 40.1], star: [69.2, 29.5], color: "#F2A33A", width: 13 },
  { base: [103.5, 73.6], tip: [104, 31.2], star: [104.2, 20.2], color: "#59B36F", width: 13 },
  { base: [125.7, 72.6], tip: [135, 40.5], star: [138.1, 29.9], color: "#3FA7D6", width: 13 },
  { base: [142.9, 89.7], tip: [156.5, 72.4], star: [163.3, 63.8], color: "#8E6FD1", width: 12 },
];

export interface FingersState {
  /** Progreso 0..1 y opacidad de la línea de cada dedo. */
  lines: readonly { progress: number; opacity: number }[];
  /** Brillo 0..1 de la estrella de cada dedo: tenue de pista, llena arriba, atenuada si ya está hecha. */
  stars: readonly number[];
  dot: Pt;
  dotVisible: boolean;
}

/** Una vuelta por dedo: sube al inhalar, pausa arriba, baja al exhalar. Los dedos ya hechos quedan atenuados. */
export function fingersState(ph: Phase, started: boolean): FingersState {
  const k = ph.cycle % 5, lv = started ? level(ph.key, ph.p) : 0, f = HAND_FINGERS[k]!;
  const lines = HAND_FINGERS.map((_, i) => {
    let progress = 0, opacity = 0.85;
    if (started) { if (i < k) { progress = 1; opacity = 0.35; } else if (i === k) progress = lv; }
    return { progress, opacity: progress > 0.001 ? opacity : 0 };
  });
  const stars = HAND_FINGERS.map((_, i) => (!started ? 0.25 : i < k ? 0.5 : i === k ? 0.25 + 0.75 * lv * lv : 0.25));
  return { lines, stars, dot: [f.base[0] + (f.tip[0] - f.base[0]) * lv, f.base[1] + (f.tip[1] - f.base[1]) * lv], dotVisible: started };
}

/* ---------- mantra ---------- */
/** Mantra: el pulgar (su estrella, en reposo en `rest`) toca la estrella de cada dedo; dedos 1..4 = índice..meñique. */
export const MANTRA_REST: Pt = HAND_FINGERS[0]!.star;
const PALM: Pt = [100, 95];
/** Hilo curvo del pulgar a cada dedo: pasa por delante de la palma (punto de control hacia el centro de la mano). */
export interface MantraArc { from: Pt; ctrl: Pt; tip: Pt; color: string }
export const MANTRA_FINGERS: readonly MantraArc[] = HAND_FINGERS.slice(1).map((f) => {
  const mx = (MANTRA_REST[0] + f.star[0]) / 2, my = (MANTRA_REST[1] + f.star[1]) / 2;
  return { from: MANTRA_REST, ctrl: [mx + (PALM[0] - mx) * 0.45, my + (PALM[1] - my) * 0.45] as Pt, tip: f.star, color: f.color };
});
/** Punto de la curva del pulgar a la punta del dedo en el instante t (0..1). */
export function arcPoint(a: MantraArc, t: number): Pt {
  const u = 1 - t;
  return [u * u * a.from[0] + 2 * u * t * a.ctrl[0] + t * t * a.tip[0], u * u * a.from[1] + 2 * u * t * a.ctrl[1] + t * t * a.tip[1]];
}

export interface MantraState {
  /** Brillo de las 4 estrellas de dedo (índice..meñique). */
  on: readonly [number, number, number, number];
  dot: Pt;
  /** Sílaba/unidad que toca decir (0..3), o -1 fuera de la inhalación. */
  unit: number;
  /** Dedo (1..4) que se está tocando, o 0 si ninguno. */
  finger: number;
  /** Cuánto ha avanzado el pulgar hacia ese dedo (0 en reposo, 1 tocando). */
  reach: number;
}

/** `order` = dedos tocados en orden (1..4). En español empieza por el meñique: [4,3,2,1]. */
export function mantraState(ph: Phase, started: boolean, finished: boolean, order: readonly number[]): MantraState {
  const on: [number, number, number, number] = [0, 0, 0, 0];
  let dot: Pt = MANTRA_REST, unit = -1, finger = 0, reach = 0;
  if (started && !finished && ph.key === "in") {
    unit = Math.min(3, Math.floor(ph.p * 4));
    const u = ph.p * 4 - unit;
    finger = order[unit]!;
    reach = u < 0.4 ? ease(u / 0.4) : u < 0.7 ? 1 : 1 - ease((u - 0.7) / 0.3);
    dot = arcPoint(MANTRA_FINGERS[finger - 1]!, reach);
    for (let i = 0; i < unit; i++) on[order[i]! - 1] = 0.4;
    on[finger - 1] = u >= 0.3 ? 1 : 0.4 * (u / 0.3);
  } else if (started && !finished && ph.key === "h1") { on.fill(0.4); }
  else if (finished) { on.fill(0.7); }
  return { on, dot, unit, finger, reach };
}
