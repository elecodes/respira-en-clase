/** Reglas de las respiraciones del lunes. Puro: sin DOM ni reloj (ADR-0003). */
export const BREATH_KINDS = ["star", "square", "flower", "balloon", "lion", "rainbow", "fingers", "wings", "count", "bell", "mantra"] as const;
export type BreathKind = (typeof BREATH_KINDS)[number];
export type PhaseKey = "in" | "h1" | "out" | "h2";
export const PHASE_KEYS: readonly PhaseKey[] = ["in", "h1", "out", "h2"];
export type Timing = Readonly<Record<PhaseKey, number>>;

/** Segundos por fase. Muchos valores son propuestos (el documento no los da): ver notas en i18n. */
export const TIMINGS: Readonly<Record<BreathKind, Timing>> = {
  star: { in: 4, h1: 0, out: 4, h2: 2 },
  square: { in: 4, h1: 4, out: 4, h2: 4 },
  flower: { in: 4, h1: 0, out: 4, h2: 0 },
  balloon: { in: 4, h1: 0, out: 4, h2: 0 },
  lion: { in: 4, h1: 0, out: 4, h2: 0 },
  rainbow: { in: 4, h1: 0, out: 4, h2: 0 },
  fingers: { in: 4, h1: 2, out: 4, h2: 0 },
  wings: { in: 4, h1: 2, out: 4, h2: 0 },
  count: { in: 60, h1: 0, out: 0, h2: 0 },
  bell: { in: 16, h1: 0, out: 0, h2: 0 },
  mantra: { in: 4.8, h1: 1.6, out: 0, h2: 0 },
};

/** Duración total (s) de las actividades que terminan solas; el resto sigue hasta parar. */
export const TIMED: Readonly<Partial<Record<BreathKind, number>>> = { count: 60, bell: 16, mantra: 64 };

/** Pausa mínima configurable por el docente (s). */
export const MIN_HOLD: Readonly<Record<BreathKind, number>> = {
  star: 0, square: 1, flower: 0, balloon: 0, lion: 0, rainbow: 0, fingers: 0, wings: 0, count: 0, bell: 0, mantra: 0,
};

export interface Phase { key: PhaseKey; p: number; cycle: number; remain: number; dur: number }

export const ease = (x: number): number => x * x * (3 - 2 * x);

export const cycleLength = (t: Timing): number => PHASE_KEYS.reduce((s, k) => s + t[k], 0);

/** Fase en el instante `time` (s). Las fases de duración 0 se saltan. */
export function phaseAt(t: Timing, time: number): Phase {
  const len = cycleLength(t);
  if (!(len > 0) || !(time >= 0)) return { key: "in", p: 0, cycle: 0, remain: len > 0 ? t.in : 0, dur: t.in };
  const cycle = Math.floor(time / len);
  let w = time - cycle * len;
  for (const key of PHASE_KEYS) {
    const dur = t[key];
    if (dur <= 0) continue;
    if (w < dur) return { key, p: w / dur, cycle, remain: dur - w, dur };
    w -= dur;
  }
  return { key: "h2", p: 1, cycle, remain: 0, dur: 1 };
}

/** Nivel 0..1 (vacío..lleno) del dibujo en la fase `key`, con progreso `p`. */
export function level(key: PhaseKey, p: number): number {
  if (key === "in") return ease(p);
  if (key === "h1") return 1;
  if (key === "out") return 1 - ease(p);
  return 0;
}

/** Orden en que el pulgar toca los dedos (0 pulgar … 4 meñique) en el mantra: empieza por el meñique en español. */
export function mantraFingerOrder(lang: "es" | "en"): readonly number[] {
  return lang === "es" ? [4, 3, 2, 1] : [1, 2, 3, 4];
}

/** Dedo que se resalta en la respiración con los dedos, según la vuelta: pulgar → meñique. */
export const fingerForCycle = (cycle: number): number => ((cycle % 5) + 5) % 5;

export const isTimed = (k: BreathKind): boolean => TIMED[k] !== undefined;
