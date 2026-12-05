import { SEMILLA_FALL, SEMILLA_WIND } from "../data/lessons";

/** Reproductor de una lección por pasos (La nube, De semilla a árbol). Inmutable y puro. */
export interface LessonState { i: number; playing: boolean; done: boolean }
export const newLesson = (): LessonState => ({ i: 0, playing: false, done: false });

/** Reproducir/pausar. Si ya terminó, vuelve a empezar. */
export function toggleLesson(s: LessonState): LessonState {
  if (s.playing) return { ...s, playing: false };
  return s.done ? { i: 0, playing: true, done: false } : { ...s, playing: true };
}

/** Termina el paso actual: pasa al siguiente o acaba la lección. Si estaba en pausa, no hace nada. */
export function advanceLesson(s: LessonState, total: number): LessonState {
  if (!s.playing) return s;
  return s.i + 1 < total ? { ...s, i: s.i + 1 } : { ...s, playing: false, done: true };
}

/** Salta a un paso (flechas). Mantiene si estaba reproduciendo. */
export function gotoLesson(s: LessonState, n: number, total: number): LessonState {
  return { i: Math.max(0, Math.min(total - 1, Math.trunc(Number.isFinite(n) ? n : 0))), playing: s.playing, done: false };
}

export type DotState = "done" | "cur" | "todo";
export const dotState = (k: number, i: number): DotState => (k < i ? "done" : k === i ? "cur" : "todo");

/** Cuánto esperar tras acabar la narración: hasta cumplir `minSecs` desde el inicio del paso (mínimo 2 s). */
export const waitAfter = (minSecs: number, elapsedMs: number): number => Math.max(2000, minSecs * 1000 - elapsedMs);

/** Qué se ve en cada paso de «De semilla a árbol»: semilla, brote, arbolito, árbol grande, regadera, hojas, viento. */
export interface SemillaStage { seed: boolean; sprout: boolean; sapling: boolean; big: boolean; can: boolean; rain: boolean; wind: boolean; fall: boolean }
export function semillaStage(i: number): SemillaStage {
  return { seed: i < 2, sprout: i === 2, sapling: i === 3, big: i >= 4, can: i === 0, rain: i === 0, wind: SEMILLA_WIND[i] ?? false, fall: SEMILLA_FALL[i] ?? false };
}
