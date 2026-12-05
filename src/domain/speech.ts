import type { BreathKind } from "./breathing";
import type { View } from "./session";

/** Qué decir y cómo se identifica el clip de audio (id estable; ver ADR-0006). */
export interface Utterance { clip: string; kind: "cue" | "number" | "unit"; value: number }
export interface SpeechState { lastPhase: string | null; lastSec: number; lastUnit: string | null }
export const SPEECH_START: SpeechState = { lastPhase: null, lastSec: -1, lastUnit: null };

/** Decide, a partir del estado de la sesión, si toca decir algo ahora. Puro: no reproduce nada. */
export function nextSpeech(state: SpeechState, kind: BreathKind, v: View, opts: { count: boolean; mantraIx: number }): { state: SpeechState; say: Utterance | null } {
  const ph = v.phase;
  if (!v.round || v.finished) return { state, say: null };
  if (kind === "mantra") {
    if (ph.key !== "in") return { state, say: null };
    const si = Math.min(3, Math.floor(ph.p * 4)), id = `${ph.cycle}:s${si}`;
    if (id === state.lastUnit) return { state, say: null };
    return { state: { ...state, lastUnit: id }, say: { clip: `m${opts.mantraIx}_${si}`, kind: "unit", value: si } };
  }
  if (kind === "count" || kind === "bell") return { state, say: null };
  const pid = `${ph.cycle}:${ph.key}`;
  if (pid !== state.lastPhase) {
    return { state: { ...state, lastPhase: pid, lastSec: 0 }, say: { clip: ph.key === "in" ? "in" : ph.key === "out" ? "out" : "hold", kind: "cue", value: 0 } };
  }
  if (opts.count) {
    const sec = Math.floor(ph.p * ph.dur + 0.001);
    if (sec >= 1 && sec > state.lastSec) return { state: { ...state, lastSec: sec }, say: { clip: `n${sec + 1}`, kind: "number", value: sec + 1 } };
  }
  return { state, say: null };
}
