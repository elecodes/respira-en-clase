import type { Lang, Messages } from "../data/i18n";
import type { Audio } from "../infra/audio";
import type { KeyValueStore } from "../infra/storage";
import { saveVoice, type VoiceSettings } from "../infra/voice-settings";
import { el } from "./dom";

export interface VoicePanel { el: HTMLElement; relabel(m: Messages, lang: Lang): void }

/** Panel de voz: activar/desactivar, decir los segundos, voz de la app o del dispositivo y velocidad. */
export function createVoicePanel(settings: VoiceSettings, audio: Audio, store: KeyValueStore, onToggle: () => void): VoicePanel {
  let m: Messages, lang: Lang = "es";
  const toggle = el("button", { class: "pbtn", type: "button", "aria-pressed": "true" });
  const title = el("h3");
  const selLabel = el("label", { for: "voiceSel" }), sel = el("select", { id: "voiceSel" });
  const rateLabel = el("label", { for: "voiceRate" }), rate = el("input", { id: "voiceRate", type: "range", min: "0.5", max: "1.5", step: "0.05" });
  const rateOut = el("output", { for: "voiceRate" });
  const countLabel = el("label", { class: "inline" }), count = el("input", { type: "checkbox" });
  countLabel.append(count, el("span"));
  const note = el("div", { class: "note lines" });
  const helpSummary = el("summary");
  const help = el("details", { class: "voice-help" }, helpSummary, note);
  const box = el("div", { class: "voice-box" }, title, el("div", { class: "vrow" }, selLabel, sel), el("div", { class: "vrow" }, rateLabel, rate, rateOut), countLabel, help);

  const save = () => saveVoice(store, settings);
  toggle.addEventListener("click", () => { settings.on = !settings.on; save(); if (!settings.on) audio.silence(); paint(); onToggle(); });
  count.addEventListener("change", () => { settings.count = count.checked; save(); });
  rate.addEventListener("input", () => { const v = Number(rate.value); if (settings.names[lang] === "") settings.appRate = v; else settings.rate = v; save(); showRate(); });
  sel.addEventListener("change", () => { settings.names[lang] = sel.value === "app" ? "" : sel.value; save(); paint(); });

  const showRate = (): void => { rateOut.textContent = `${Number(rate.value).toFixed(2).replace(/0$/, "")}×`; };
  function paint(): void {
    const b = m.breath, app = settings.names[lang] === "";
    toggle.textContent = settings.on ? b.voiceOn : b.voiceOff; toggle.setAttribute("aria-pressed", String(settings.on));
    title.textContent = b.voiceTitle; helpSummary.textContent = b.voiceHelp; selLabel.textContent = b.voiceSel; rateLabel.textContent = b.voiceRate;
    (countLabel.lastElementChild as HTMLElement).textContent = b.voiceCount; count.checked = settings.count;
    sel.replaceChildren(el("option", { value: "app" }, b.voiceApp));
    for (const v of audio.deviceVoices(lang)) sel.append(el("option", { value: v.name }, `${b.voiceDev}: ${v.name}`));
    sel.value = app || ![...sel.options].some((o) => o.value === settings.names[lang]) ? "app" : settings.names[lang];
    rate.min = app ? "0.7" : "0.5"; rate.max = app ? "1.3" : "1.5";
    rate.value = String(app ? settings.appRate : settings.rate);
    showRate();
    note.replaceChildren(...(app ? b.voiceNoteApp : b.voiceNote).split("\n").map((t) => el("span", { class: "nl" }, t)));
  }
  const wrap = el("div", { class: "voice" }, toggle, box);
  return { el: wrap, relabel(nm, nl) { m = nm; lang = nl; paint(); } };
}
