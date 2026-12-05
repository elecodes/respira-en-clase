import { fmt, type Messages } from "../data/i18n";
import type { BreathKind } from "../domain/breathing";
import { roundLabel } from "../domain/rounds";
import type { View } from "../domain/session";

export interface CueText { word: string; count: string; counter: string }
export interface CueOptions { showTime: boolean; mantraIx: number }

/** Texto que se muestra en cada momento: palabra grande, cuenta atrás y contador. Puro, sin DOM. */
export function cueText(kind: BreathKind, v: View, m: Messages, o: CueOptions): CueText {
  const b = m.breath, started = v.round > 0;

  if (kind === "mantra") {
    const M = b.mantras[o.mantraIx] ?? b.mantras[0]!;
    const rep = fmt(b.mantraRep, { n: Math.min(10, started ? v.phase.cycle + 1 : 1) });
    if (started && v.finished) return { word: b.mantraDone, count: "", counter: b.mantraEnd };
    if (started && v.phase.key === "in") return { word: M.units[Math.min(3, Math.floor(v.phase.p * 4))] ?? M.full, count: "", counter: rep };
    return { word: M.full, count: "", counter: rep };
  }
  if (!started) return { word: b.ready, count: "", counter: b.idle };
  if (kind === "count") {
    return {
      word: v.finished ? b.countDone : b.countWord,
      count: o.showTime && !v.finished ? String(Math.max(0, Math.ceil(60 - v.t))) : "",
      counter: v.finished ? b.countAsk : "",
    };
  }
  if (kind === "bell") return { word: v.finished ? b.bellDone : b.bellWord, count: "", counter: v.finished ? b.bellAsk : b.bellAskNow };

  const word = kind === "lion" && v.word === "exhale" ? b.roar : v.word === "inhale" ? b.inhale : v.word === "exhale" ? b.exhale : b.hold;
  const r = roundLabel(kind, v.round - 1);
  const c = kind === "rainbow" ? b.colors[r.index] ?? "" : kind === "fingers" ? b.fingerNames[r.index] ?? "" : "";
  return { word, count: v.count, counter: fmt(b.counter[kind], { n: r.n, c }) };
}
