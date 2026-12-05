import { ease, level, type Phase } from "./breathing";
import type { Pt } from "./star";

const lerp = (a: Pt, b: Pt, p: number): Pt => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];

/* ---------- cuadrado ---------- */
export const SQUARE: readonly [Pt, Pt, Pt, Pt] = [[40, 160], [40, 40], [160, 40], [160, 160]];
export interface PathState { lit: readonly Pt[]; dot: Pt }

/** Cada fase recorre un lado: inhalar sube, pausa avanza, exhalar baja, pausa vuelve. */
export function squareState(ph: Phase, started: boolean): PathState {
  const [A, B, C, D] = SQUARE;
  if (!started) return { lit: [], dot: A };
  if (ph.key === "in") { const dot = lerp(A, B, ph.p); return { lit: [A, dot], dot }; }
  if (ph.key === "h1") { const dot = lerp(B, C, ph.p); return { lit: [A, B, dot], dot }; }
  if (ph.key === "out") { const dot = lerp(C, D, ph.p); return { lit: [A, B, C, dot], dot }; }
  const dot = lerp(D, A, ph.p); return { lit: [A, B, C, D, dot], dot };
}

/* ---------- flor y globo ---------- */
export interface FlowerState { scale: number; rotate: number }
export function flowerState(ph: Phase, started: boolean): FlowerState {
  const e = started ? level(ph.key, ph.p) : 0;
  return { scale: 0.3 + 0.7 * e, rotate: (ph.cycle % 2 ? 8 : -8) * e };
}

export interface BalloonState { w: number; h: number; x: number; y: number }
/** El globo crece desde el suelo (y = 188) manteniendo su proporción. */
export function balloonState(ph: Phase, started: boolean): BalloonState {
  const e = started ? level(ph.key, ph.p) : 0, h = 172 * (0.55 + 0.45 * e), w = h * 0.566;
  return { w, h, x: 100 - w / 2, y: 188 - h };
}

/* ---------- arco iris ---------- */
export const RAINBOW_COLORS = ["#E5483E", "#F28A2E", "#F6C531", "#5BB85D", "#3FA7D6", "#4A5BC7", "#8E5BC7"] as const;
export interface RainbowState {
  /** Progreso 0..1 de cada una de las 7 bandas. */
  bands: readonly number[];
  /** Corazón: opacidad y escala. */
  heart: { opacity: number; scale: number };
  /** Ondas al exhalar: radio y opacidad. */
  ripples: readonly { r: number; opacity: number }[];
  color: string;
}
export function rainbowState(ph: Phase, started: boolean): RainbowState {
  const k = ph.cycle % 7, bands: number[] = [];
  for (let i = 0; i < 7; i++) {
    let p = 0;
    if (started) { if (i < k) p = 1; else if (i === k) p = ph.key === "in" ? ease(ph.p) : 1; }
    bands.push(p);
  }
  let h = 0.25;
  if (started) { if (ph.key === "in") h = 0.25 + 0.75 * ease(ph.p); else if (ph.key === "h1") h = 1; else if (ph.key === "out") h = 1 - 0.75 * ph.p; }
  const ripples = [0, 1].map((j) => {
    if (!(started && ph.key === "out")) return { r: 30, opacity: 0 };
    const q = Math.max(0, Math.min(1, (ph.p - 0.3 * j) / 0.7));
    return { r: 30 + 65 * q, opacity: q > 0 && q < 1 ? 0.8 * (1 - q) : 0 };
  });
  return { bands, heart: { opacity: h, scale: 1 + (0.25 * (h - 0.25)) / 0.75 }, ripples, color: RAINBOW_COLORS[k]! };
}

/* ---------- león ---------- */
export interface LionState { scale: number; shake: number; roar: number; waves: readonly number[] }
/** Al exhalar abre la boca (roar 0..1), tiembla y lanza hasta 3 ondas de sonido. */
export function lionState(ph: Phase, started: boolean): LionState {
  const e = started ? level(ph.key, ph.p) : 0;
  let open = 0;
  if (started && ph.key === "out") open = Math.min(1, ph.p * 6) * (ph.p > 0.9 ? (1 - ph.p) / 0.1 : 1);
  const shake = open > 0.2 ? Math.sin(ph.p * 60) * 2.2 * open : 0;
  return {
    scale: 0.72 + 0.28 * e + 0.08 * open,
    shake,
    roar: Math.min(1, open * 2.5),
    waves: [0, 1, 2].map((j) => Math.max(0, Math.min(1, open * 1.6 - j * 0.35))),
  };
}

/* ---------- alas ---------- */
export interface WingsState { poses: readonly [number, number, number]; wingScaleX: number; wingScaleY: number; wingOpacity: number }
/** Montaña → pájaro con alas abiertas → montaña con brazos arriba, según el nivel de inhalación. */
export function wingsState(ph: Phase, started: boolean): WingsState {
  const lv = started ? level(ph.key, ph.p) : 0, clamp = (x: number) => Math.max(0, Math.min(1, x));
  const o0 = clamp(1 - lv / 0.3), o2 = clamp((lv - 0.62) / 0.25), o1 = Math.max(0, 1 - o0 - o2);
  return { poses: [o0, o1, o2], wingScaleX: 0.5 + 0.6 * lv, wingScaleY: 0.8 + 0.3 * lv, wingOpacity: 0.3 + 0.7 * lv };
}

/* ---------- contando y campana ---------- */
export interface CountState { glowR: number; coreR: number; coreOpacity: number; check: boolean; ring: number }
/** Reloj de 60 s: latido suave, anillo que se llena y ✓ al terminar. */
export function countState(t: number, started: boolean, finished: boolean): CountState {
  const pulse = started && !finished ? Math.sin((t * Math.PI) / 3) : 0;
  return {
    glowR: 44 + 9 * pulse, coreR: finished ? 40 : 26 + 3 * pulse, coreOpacity: finished ? 1 : 0.55, check: finished,
    ring: !started ? 0 : finished ? 1 : Math.min(1, t / 60),
  };
}

export interface BellState { rotate: number; opacity: number; waves: readonly number[] }
/** Cuenco: vibra y se apaga en 16 s; tres pares de ondas pulsan y se desvanecen. */
export function bellState(t: number, started: boolean, finished: boolean): BellState {
  const v = started && !finished ? Math.pow(Math.max(0, 1 - t / 16), 1.6) : 0;
  const ang = started && !finished ? 14 * Math.exp(-t / 1.6) * Math.sin(t * 9) : 0;
  const waves = [0, 1, 2, 3, 4, 5].map((j) => Math.max(0, v * (0.55 + 0.45 * Math.sin(t * 4 - Math.floor(j / 2) * 1.3))));
  return { rotate: ang * 0.5, opacity: finished ? 0.6 : 1, waves };
}
