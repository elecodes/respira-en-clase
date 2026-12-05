import { SHOW_REVIEW_NOTES } from "../../infra/edition";
import type { Lang, Messages } from "../../data/i18n";
import { loadVoice, type VoiceSettings } from "../../infra/voice-settings";
import type { Screen, ScreenContext } from "../activities";
import { el } from "../dom";
import { createVoicePanel } from "../voice-panel";

export interface Shell {
  readonly el: HTMLSection;
  readonly settings: VoiceSettings;
  m: Messages;
  lang: Lang;
  /** Ajustes de voz listos para pasar a `audio.narrate`. */
  speech(): { on: boolean; lang: Lang; rate: number; appRate: number; voiceName: string };
  title: HTMLElement; sub: HTMLElement; note: HTMLElement; back: HTMLButtonElement;
}
type HTMLSection = HTMLElement;

/** Esqueleto común de las lecciones: volver, título, subtítulo, contenido, voz y nota. */
export function createShell(ctx: ScreenContext, body: Node[], onVoiceToggle: () => void = () => undefined, withVoice = true): Shell & { relabelShell(m: Messages, lang: Lang): void } {
  const settings = loadVoice(ctx.store);
  const back = el("button", { class: "pbtn", type: "button" });
  back.addEventListener("click", () => ctx.onBack());
  const title = el("h2"), sub = el("p", { class: "sub" }), note = el("p", { class: "note" });
  const voice = createVoicePanel(settings, ctx.audio, ctx.store, onVoiceToggle);
  const noteSummary = el("summary");
  const noteBox = el("details", { class: "docnote", hidden: !SHOW_REVIEW_NOTES }, noteSummary, note);
  const root = el("section", { class: "card" }, back, title, sub, ...body, ...(withVoice ? [voice.el] : []), noteBox);
  const shell = {
    el: root, settings, m: ctx.m, lang: ctx.lang, title, sub, note, back,
    speech() { return { on: settings.on, lang: shell.lang, rate: settings.rate, appRate: settings.appRate, voiceName: settings.names[shell.lang] }; },
    relabelShell(m: Messages, lang: Lang) { shell.m = m; shell.lang = lang; noteSummary.textContent = m.breath.docNotes; back.textContent = lang === "es" ? "← Semana" : "← Week"; voice.relabel(m, lang); },
  };
  shell.relabelShell(ctx.m, ctx.lang);
  return shell;
}
export type { Screen };
