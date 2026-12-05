import { GUIDED } from "../../data/extra";
import { fmt } from "../../data/i18n";
import { advanceLesson, dotState, gotoLesson, newLesson, toggleLesson, waitAfter, type LessonState } from "../../domain/lesson";
import type { Screen, ScreenContext } from "../activities";
import { el } from "../dom";
import { createShell } from "./shell";
import { createVisual } from "./visuals";

interface GuidedText {
  title: string; sub: string; note: string; steps: string[]; names?: string[];
  sheet?: { title: string; materials: string[]; how: string[] };
}
const textsOf = (ctx: { m: ScreenContext["m"] }, id: string): GuidedText => (ctx.m.extra as unknown as Record<string, GuidedText>)[id]!;

/**
 * Lección guiada genérica: una escena, una frase por paso con su voz, puntos de avance y anterior/siguiente.
 * Sirve para relajaciones, cuentos y secuencias de posturas; cada una se define en `data/extra.ts` + i18n `extra.<id>`.
 */
export function createGuidedScreen(id: string, ctx: ScreenContext): Screen {
  const cfg = GUIDED[id];
  if (!cfg) throw new Error(`Lección sin configurar: ${id}`);
  const total = cfg.minSecs.length;
  let state: LessonState = newLesson();
  let timer: ReturnType<typeof setTimeout> | 0 = 0;

  const visual = createVisual(cfg);
  const dots = el("div", { class: "dots" });
  for (let i = 0; i < total; i++) dots.append(el("span", { class: "dot" }));
  const stepLabel = el("div", { class: "counter" }), name = el("div", { class: "cue-word", style: "font-size:1.8rem;text-align:center" });
  const said = el("p", { class: "said", "aria-live": "polite" });
  const prev = el("button", { class: "pbtn", type: "button" }), btn = el("button", { class: "pbtn primary", type: "button" }), next = el("button", { class: "pbtn", type: "button" });
  const sheetBox = el("details", { class: "sheet" });
  const sh = createShell(ctx, [visual.el, dots, stepLabel, name, said, el("div", { class: "actions" }, prev, btn, next), sheetBox]);
  const T = () => textsOf(sh, id);

  function paintSheet(): void {
    const s = T().sheet;
    sheetBox.hidden = !s;
    if (!s) return;
    sheetBox.replaceChildren(el("summary", {}, s.title), el("h4", {}, sh.m.days.wedMat), el("ul", {}, ...s.materials.map((x) => el("li", {}, x))), el("ol", {}, ...s.how.map((x) => el("li", {}, x))));
  }
  function paint(): void {
    const L = sh.m.days, t = T();
    [...dots.children].forEach((d, k) => { const s = dotState(k, state.i); d.className = s === "todo" ? "dot" : `dot ${s}`; });
    name.textContent = t.names?.[state.i] ?? ""; name.hidden = !t.names;
    said.textContent = state.i === 0 && !state.playing && !state.done ? t.sub : t.steps[state.i] ?? "";
    stepLabel.textContent = fmt(L.thuStep, { n: state.i + 1, m: total });
    btn.textContent = state.playing ? L.pause : state.done ? L.again : L.play;
    prev.textContent = L.prev; next.textContent = L.next;
    prev.disabled = state.i === 0; next.disabled = state.i === total - 1;
    sh.title.textContent = t.title; sh.sub.textContent = t.sub; sh.note.textContent = t.note;
    visual.el.setAttribute("aria-label", t.title);
    visual.draw(state.i);
    paintSheet();
  }
  const speech = (i: number): string => { const t = T(); return t.names ? `${t.names[i] ?? ""}. ${t.steps[i] ?? ""}` : t.steps[i] ?? ""; };
  function stop(): void { ctx.audio.stopNarration(); if (timer) clearTimeout(timer); timer = 0; }
  function run(): void {
    if (!state.playing) return;
    const i = state.i, t0 = Date.now(); paint();
    ctx.audio.narrate(`${id}_${String(i + 1).padStart(2, "0")}`, speech(i), sh.speech(), () => {
      timer = setTimeout(() => {
        if (!state.playing) return;
        state = advanceLesson(state, total);
        if (state.playing) run(); else paint();
      }, waitAfter(cfg!.minSecs[i] ?? 8, Date.now() - t0));
    });
  }
  function go(n: number): void {
    const was = state.playing; stop();
    state = gotoLesson({ ...state, playing: was }, n, total); paint(); if (was) run();
  }
  btn.addEventListener("click", () => {
    ctx.audio.unlock();
    if (state.playing) { state = toggleLesson(state); stop(); paint(); return; }
    state = toggleLesson(state); paint(); run();
  });
  prev.addEventListener("click", () => go(state.i - 1));
  next.addEventListener("click", () => go(state.i + 1));
  paint();
  return { el: sh.el, relabel(m, lang) { sh.relabelShell(m, lang); paint(); }, destroy: stop };
}
