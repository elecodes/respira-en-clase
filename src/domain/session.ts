import { MIN_HOLD, TIMED, TIMINGS, phaseAt, type BreathKind, type Phase, type PhaseKey, type Timing } from "./breathing";

/** Estado de una sesión de respiración. Inmutable: cada operación devuelve otro estado. */
export interface Session {
  readonly kind: BreathKind;
  readonly timing: Timing;
  readonly started: boolean;
  readonly running: boolean;
  /** Segundos acumulados hasta `since` (sin contar el tramo en marcha). */
  readonly base: number;
  /** Instante (ms) en que se reanudó; solo vale si running. */
  readonly since: number;
}

export const newSession = (kind: BreathKind, timing: Timing = TIMINGS[kind]): Session =>
  ({ kind, timing, started: false, running: false, base: 0, since: 0 });

export const elapsed = (s: Session, nowMs: number): number =>
  s.running ? s.base + Math.max(0, nowMs - s.since) / 1000 : s.base;

export const start = (s: Session, nowMs: number): Session =>
  s.running ? s : { ...s, started: true, running: true, since: nowMs };

export const pause = (s: Session, nowMs: number): Session =>
  s.running ? { ...s, running: false, base: elapsed(s, nowMs) } : s;

export const reset = (s: Session): Session => newSession(s.kind, s.timing);

export const toggle = (s: Session, nowMs: number): Session => (s.running ? pause(s, nowMs) : start(s, nowMs));

/** Cambia la duración de una fase (el docente la ajusta). Reinicia la sesión. Límites: 1..10 s; pausas desde MIN_HOLD. */
export function adjust(s: Session, key: PhaseKey, delta: number): Session {
  const lo = key === "in" || key === "out" ? 1 : MIN_HOLD[s.kind];
  const v = Math.max(lo, Math.min(10, s.timing[key] + delta));
  return newSession(s.kind, { ...s.timing, [key]: v });
}

export type CueWord = "ready" | "inhale" | "hold" | "exhale";
export interface View {
  readonly phase: Phase;
  readonly word: CueWord;
  /** Cuenta atrás de la fase ("4", "3"…), vacía si no ha empezado. */
  readonly count: string;
  /** Número de la vuelta (1, 2…). 0 si no ha empezado. */
  readonly round: number;
  readonly finished: boolean;
  /** Segundos transcurridos (limitados a la duración total en las actividades temporizadas). */
  readonly t: number;
}

export function view(s: Session, nowMs: number): View {
  const raw = elapsed(s, nowMs);
  const total = TIMED[s.kind];
  const finished = s.started && total !== undefined && raw >= total;
  if (!s.started) return { phase: { key: "in", p: 0, cycle: 0, remain: 0, dur: 1 }, word: "ready", count: "", round: 0, finished: false, t: 0 };
  if (finished) return { phase: { key: "in", p: 1, cycle: 0, remain: 0, dur: total }, word: "inhale", count: "", round: 1, finished: true, t: total };
  const phase = phaseAt(s.timing, raw);
  const word: CueWord = phase.key === "in" ? "inhale" : phase.key === "out" ? "exhale" : "hold";
  return { phase, word, count: String(Math.max(1, Math.ceil(phase.remain - 0.001))), round: phase.cycle + 1, finished: false, t: raw };
}
