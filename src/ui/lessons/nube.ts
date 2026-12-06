import { NUBE_FRAMES, NUBE_PAUSE_SECS } from "../../data/lessons";
import { advanceLesson, dotState, newLesson, toggleLesson, type LessonState } from "../../domain/lesson";
import type { Screen, ScreenContext } from "../activities";
import { el, kidMarkup, parseSvg } from "../dom";
import { TUE_SVG } from "../scene-svg";
import { createShell } from "./shell";

/** Martes: «La nube», relajación guiada de 12 frases con narración y escena animada. */
export function createNubeScreen(ctx: ScreenContext): Screen {
  let state: LessonState = newLesson();
  let timer: ReturnType<typeof setTimeout> | 0 = 0;

  const sceneBox = el("div", { class: "scene", role: "img" });
  const svgEl = parseSvg(TUE_SVG.replace("%%KID%%", kidMarkup("rest")));
  sceneBox.append(svgEl);
  const bg = svgEl.querySelector<SVGImageElement>("#tBg")!;
  const cloud = svgEl.querySelector<SVGGElement>("#tCloud")!, kid = svgEl.querySelector<SVGGElement>("#tKid")!;
  const dots = el("div", { class: "dots" });
  for (let i = 0; i < 12; i++) dots.append(el("span", { class: "dot" }));
  const said = el("p", { class: "said", "aria-live": "polite" });
  const btn = el("button", { class: "pbtn primary", type: "button" });
  const sh = createShell(ctx, [sceneBox, dots, said, el("div", { class: "actions" }, btn)]);

  const texts = () => sh.m.lessons.nube;
  function frame(i: number): void {
    const [x, y, s, op, on] = NUBE_FRAMES[i]!;
    cloud.style.transform = `translate(${x}px,${y}px) scale(${s})`; cloud.style.opacity = String(op);
    // El paisaje es lo que el niño imagina: aparece con los ojos cerrados (pasos 2–11) y se va al abrirlos.
    bg.style.opacity = i >= 1 && i <= 10 ? "1" : "0";
    const k = on ? 0.64 : 0.9;
    const kx = on ? x - 50 * k : 55, ky = on ? y - 30 * s - 96 * k : 178 - 96 * k;
    kid.style.transform = `translate(${kx}px,${ky}px) scale(${k})`;
  }
  function paint(): void {
    const L = sh.m.days;
    [...dots.children].forEach((d, k) => { d.className = `dot ${dotState(k, state.i) === "todo" ? "" : dotState(k, state.i)}`.trim(); });
    said.textContent = state.done ? L.tueTalk : state.i === 0 && !state.playing ? L.tueSub : texts()[state.i] ?? "";
    btn.textContent = state.playing ? L.pause : state.done ? L.again : L.play;
    sh.title.textContent = L.tueTitle; sh.sub.textContent = L.tueSub; sh.note.textContent = L.tueNote;
    sceneBox.setAttribute("aria-label", L.tueTitle);
    frame(state.done ? 11 : state.i);
  }
  function stop(): void { ctx.audio.stopNarration(); if (timer) clearTimeout(timer); timer = 0; }
  function run(): void {
    if (!state.playing) return;
    const i = state.i; paint();
    ctx.audio.narrate(`nube_${String(i + 1).padStart(2, "0")}`, texts()[i] ?? "", sh.speech(), () => {
      timer = setTimeout(() => {
        if (!state.playing) return;
        state = advanceLesson(state, 12);
        if (state.playing) run(); else paint();
      }, (NUBE_PAUSE_SECS[i] ?? 4) * 1000);
    });
  }
  btn.addEventListener("click", () => {
    ctx.audio.unlock();
    if (state.playing) { state = toggleLesson(state); stop(); paint(); return; }
    state = toggleLesson(state); paint(); run();
  });
  paint();
  return { el: sh.el, relabel(m, lang) { sh.relabelShell(m, lang); paint(); }, destroy: stop };
}
