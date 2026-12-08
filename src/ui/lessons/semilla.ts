import { SEMILLA_POSES, SEMILLA_STEP_SECS, SEMILLA_SWAP, SEMILLA_SWAP_MS } from "../../data/lessons";
import { fmt } from "../../data/i18n";
import { advanceLesson, dotState, gotoLesson, newLesson, semillaStage, toggleLesson, waitAfter, type LessonState } from "../../domain/lesson";
import type { Screen, ScreenContext } from "../activities";
import { el, kidImage, parseSvg, svg } from "../dom";
import { THU_SVG } from "../scene-svg";
import { createShell } from "./shell";

const STEPS = 8;

/** Jueves: «De semilla a árbol», ocho posturas con la semilla que crece. */
export function createSemillaScreen(ctx: ScreenContext): Screen {
  let state: LessonState = newLesson();
  let timer: ReturnType<typeof setTimeout> | 0 = 0;
  let shownPose = "";
  let swapTimer: ReturnType<typeof setInterval> | 0 = 0;

  const sceneBox = el("div", { class: "scene", role: "img" });
  const svgEl = parseSvg(THU_SVG);
  sceneBox.append(svgEl);
  const $ = (id: string) => svgEl.querySelector<SVGGraphicsElement>(`#${id}`)!;
  const dots = el("div", { class: "dots" });
  for (let i = 0; i < STEPS; i++) dots.append(el("span", { class: "dot" }));
  const stepLabel = el("div", { class: "counter" }), name = el("div", { class: "cue-word", style: "font-size:1.8rem;text-align:center" });
  const said = el("p", { class: "said", "aria-live": "polite" });
  const prev = el("button", { class: "pbtn", type: "button" }), btn = el("button", { class: "pbtn primary", type: "button" }), next = el("button", { class: "pbtn", type: "button" });
  const sh = createShell(ctx, [sceneBox, dots, stepLabel, name, said, el("div", { class: "actions" }, prev, btn, next)]);

  function scene(i: number): void {
    const s = semillaStage(i);
    const bare = i >= 6; // desde que caen las hojas, la copa queda más clara y las hojas se quedan en el suelo
    $("sTree").setAttribute("class", `tree${s.wind ? " wind" : ""}${s.fall ? " shake" : ""}`);
    $("sLeaves").setAttribute("class", s.fall ? "fall" : bare ? "fallen" : "");
    $("sCrownFull").style.opacity = bare ? "0" : "1"; $("sCrownThin").style.opacity = bare ? "1" : "0";
    $("sDrops").setAttribute("class", s.rain ? "rain" : "");
    $("sCan").style.opacity = s.can ? "1" : "0"; $("sSeed").style.opacity = s.seed ? "1" : "0";
    $("sPlant").style.opacity = s.sprout ? "1" : "0"; $("sSap").style.opacity = s.sapling ? "1" : "0"; $("sBig").style.opacity = s.big ? "1" : "0";
    const pose = SEMILLA_POSES[i]!, key = `${pose}:${i}`, holder = $("sKid");
    if (shownPose !== key) {
      shownPose = key;
      const g = svg("g", { transform: "translate(-6 99) scale(0.8)" }); g.append(kidImage(pose));
      holder.replaceChildren(g);
      if (swapTimer) clearInterval(swapTimer);
      swapTimer = 0;
      const other = SEMILLA_SWAP[pose];
      if (other) { let side = false; swapTimer = setInterval(() => { side = !side; g.replaceChildren(kidImage(side ? other : pose)); }, SEMILLA_SWAP_MS); }
      holder.setAttribute("class", "pop"); void holder.getBoundingClientRect(); holder.setAttribute("class", "pop in");
    }
  }
  function paint(): void {
    const L = sh.m.days, st = sh.m.lessons.semilla[state.i] ?? ["", ""];
    [...dots.children].forEach((d, k) => { const s = dotState(k, state.i); d.className = s === "todo" ? "dot" : `dot ${s}`; });
    name.textContent = st[0] ?? ""; said.textContent = st[1] ?? "";
    stepLabel.textContent = fmt(L.thuStep, { n: state.i + 1, m: STEPS });
    btn.textContent = state.playing ? L.pause : state.done ? L.again : L.play;
    prev.textContent = L.prev; next.textContent = L.next;
    prev.disabled = state.i === 0; next.disabled = state.i === STEPS - 1;
    sh.title.textContent = L.thuTitle; sh.sub.textContent = L.thuSub; sh.note.textContent = L.thuNote;
    sceneBox.setAttribute("aria-label", L.thuTitle);
    scene(state.i);
  }
  function stop(): void { ctx.audio.stopNarration(); if (timer) clearTimeout(timer); timer = 0; }
  function run(): void {
    if (!state.playing) return;
    const i = state.i, t0 = Date.now(); paint();
    ctx.audio.narrate(`semilla_0${i + 1}`, sh.m.lessons.semilla[i]?.[1] ?? "", { ...sh.speech(), soft: true }, () => {
      timer = setTimeout(() => {
        if (!state.playing) return;
        state = advanceLesson(state, STEPS);
        if (state.playing) run(); else paint();
      }, waitAfter(SEMILLA_STEP_SECS, Date.now() - t0));
    });
  }
  function go(n: number): void {
    const was = state.playing; stop();
    state = gotoLesson({ ...state, playing: was }, n, STEPS); paint(); if (was) run();
  }
  btn.addEventListener("click", () => {
    ctx.audio.unlock();
    if (state.playing) { state = toggleLesson(state); stop(); paint(); return; }
    state = toggleLesson(state); paint(); run();
  });
  prev.addEventListener("click", () => go(state.i - 1));
  next.addEventListener("click", () => go(state.i + 1));
  paint();
  return { el: sh.el, relabel(m, lang) { sh.relabelShell(m, lang); paint(); }, destroy() { stop(); if (swapTimer) clearInterval(swapTimer); swapTimer = 0; } };
}
