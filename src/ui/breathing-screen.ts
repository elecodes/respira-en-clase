import { SHOW_REVIEW_NOTES } from "../infra/edition";
import { messages, type Lang, type Messages } from "../data/i18n";
import { PHASE_KEYS, isTimed, type BreathKind } from "../domain/breathing";
import { adjust, newSession, pause, reset, start, view, type Session } from "../domain/session";
import { SPEECH_START, nextSpeech, type SpeechState, type Utterance } from "../domain/speech";
import { createTicker, keepAwake } from "../infra/clock";
import { loadVoice } from "../infra/voice-settings";
import type { Screen, ScreenContext } from "./activities";
import { cueText } from "./cue-text";
import { el, svg } from "./dom";
import type { SceneFactory } from "./scenes/scene";
import { createVoicePanel } from "./voice-panel";

export function createBreathingScreen(kind: BreathKind, makeScene: SceneFactory, ctx: ScreenContext): Screen {
  let m: Messages = ctx.m, lang: Lang = ctx.lang;
  let session: Session = newSession(kind);
  let awake: { release(): void } | null = null;
  let speech: SpeechState = SPEECH_START;
  let showTime = false, mantraIx = 0;
  const settings = loadVoice(ctx.store);
  const timed = isTimed(kind);

  const stage = el("div", { class: "stage", role: "img" });
  const canvas = svg("svg", { viewBox: "0 0 200 200", "aria-hidden": "true" });
  stage.append(canvas);
  const scene = makeScene(canvas);

  const back = el("button", { class: "pbtn", type: "button" });
  const title = el("h2");
  const desc = el("p", { class: "sub" });
  const word = el("div", { class: "cue-word" });
  const count = el("div", { class: "cue-count" });
  const counter = el("div", { class: "note", style: "text-align:center" });
  const cue = el("div", { class: "cue", "aria-live": "polite" }, word, count);
  const startBtn = el("button", { class: "pbtn primary", type: "button" });
  const resetBtn = el("button", { class: "pbtn", type: "button" });
  const timeBtn = el("button", { class: "pbtn", type: "button", hidden: kind !== "count" });
  const otherBtn = el("button", { class: "pbtn", type: "button", hidden: kind !== "mantra" });
  const touchImg = el("img", { src: "img/mantra_touch.webp", alt: "", width: "430", height: "560", draggable: "false" });
  const touchCap = el("figcaption", { class: "note" });
  const touch = el("figure", { class: "touchfig", hidden: kind !== "mantra" }, touchImg, touchCap);
  const secsTitle = el("h3", { hidden: timed });
  const steps = el("div", { class: "steps", hidden: timed });
  const note = el("p", { class: "note" });
  const docSummary = el("summary");
  const docList = el("ul");
  const docNote = el("details", { class: "docnote", hidden: true }, docSummary, docList);
  const otherLang = el("p", { class: "otherlang", hidden: kind !== "mantra" });

  const outputs = new Map<string, HTMLOutputElement>();
  const labels = new Map<string, HTMLElement>();
  for (const key of PHASE_KEYS) {
    const out = el("output", { id: `sv-${kind}-${key}` });
    const lab = el("label", { for: out.id });
    const minus = el("button", { class: "pbtn", type: "button", "aria-label": "−" }, "−");
    const plus = el("button", { class: "pbtn", type: "button", "aria-label": "+" }, "+");
    minus.addEventListener("click", () => change(key, -1));
    plus.addEventListener("click", () => change(key, 1));
    outputs.set(key, out); labels.set(key, lab);
    steps.append(el("div", { class: "step" }, lab, el("span", { class: "ctl" }, minus, out, plus)));
  }

  const voicePanel = createVoicePanel(settings, ctx.audio, ctx.store, () => paint());
  voicePanel.el.hidden = kind === "count" || kind === "bell";

  const ticker = createTicker(() => paint());

  function halt(): void { ticker.stop(); awake?.release(); awake = null; ctx.audio.silence(); speech = SPEECH_START; }
  function change(key: (typeof PHASE_KEYS)[number], d: number): void { halt(); session = adjust(session, key, d); text(); paint(); }

  ctx.audio.preload(lang);
  startBtn.addEventListener("click", () => {
    ctx.audio.unlock();
    if (session.running) { session = pause(session, performance.now()); halt(); }
    else {
      if (view(session, performance.now()).finished) session = reset(session);
      const fresh = !session.started;
      session = start(session, performance.now());
      speech = SPEECH_START;
      ctx.audio.preload(lang);
      if (kind === "bell" && fresh) ctx.audio.ringBell();
      ticker.start(); awake ??= keepAwake();
    }
    text(); paint();
  });
  resetBtn.addEventListener("click", () => { halt(); session = reset(session); text(); paint(); });
  timeBtn.addEventListener("click", () => { showTime = !showTime; text(); paint(); });
  otherBtn.addEventListener("click", () => { halt(); mantraIx = (mantraIx + 1) % m.breath.mantras.length; session = reset(session); text(); paint(); });
  back.addEventListener("click", () => ctx.onBack());

  const utteranceText = (u: Utterance): string => {
    const b = m.breath;
    if (u.kind === "number") return String(u.value);
    if (u.kind === "unit") return (b.mantras[mantraIx]?.units[u.value] ?? "").replace("-", "");
    return u.clip === "in" ? b.inhale : u.clip === "out" ? b.exhale : b.hold;
  };

  function text(): void {
    const b = m.breath, v = view(session, performance.now());
    back.textContent = lang === "es" ? "← Semana" : "← Week";
    title.textContent = b.tabs[kind];
    desc.textContent = b.desc[kind];
    const lines = b.note[kind].split("\n");
    const multi = lines.length > 1;
    note.hidden = multi || !SHOW_REVIEW_NOTES; note.textContent = multi ? "" : b.note[kind];
    docNote.hidden = !multi || !SHOW_REVIEW_NOTES; docSummary.textContent = b.docNotes;
    docList.replaceChildren(...lines.map((t) => el("li", {}, t)));
    touchCap.textContent = b.mantraTouch;
    stage.setAttribute("aria-label", b.tabs[kind]);
    startBtn.textContent = session.running ? b.stop : session.started && !v.finished ? b.resume : b.start;
    resetBtn.textContent = b.reset;
    timeBtn.textContent = showTime ? b.hideT : b.showT;
    otherBtn.textContent = b.otherM;
    secsTitle.textContent = b.secs;
    for (const key of PHASE_KEYS) {
      labels.get(key)!.textContent = b.labels[key];
      outputs.get(key)!.textContent = `${session.timing[key]} s`;
    }
  }

  function paint(): void {
    const now = performance.now(), v = view(session, now);
    if (v.finished && session.running) { session = pause(session, now); halt(); text(); }
    const c = cueText(kind, v, m, { showTime, mantraIx });
    word.textContent = c.word; count.textContent = c.count; counter.textContent = c.counter;
    if (kind === "mantra") {
      const other = messages(lang === "es" ? "en" : "es").breath.mantras[mantraIx]?.full ?? "";
      otherLang.replaceChildren(`${m.breath.mantraOther} `, el("b", {}, other));
    }
    scene.draw(v, session.started, { lang, showTime });
    if (session.running && settings.on) {
      const r = nextSpeech(speech, kind, v, { count: settings.count, mantraIx });
      speech = r.state;
      if (r.say) ctx.audio.say(r.say.clip, utteranceText(r.say), { lang, rate: settings.rate, appRate: settings.appRate, voiceName: settings.names[lang] });
    }
  }

  const root = el("section", { class: "card" }, back, title, desc, stage, touch, cue, counter, otherLang, el("div", { class: "actions" }, startBtn, resetBtn, timeBtn, otherBtn), voicePanel.el, secsTitle, steps, note, docNote);
  voicePanel.relabel(m, lang);
  text(); paint();

  return {
    el: root,
    relabel(nm, nl) { m = nm; lang = nl; voicePanel.relabel(m, lang); if (session.running) ctx.audio.preload(lang); text(); paint(); },
    destroy() { halt(); },
  };
}
