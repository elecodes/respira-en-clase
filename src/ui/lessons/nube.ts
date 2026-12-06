import { NUBE_FRAMES, NUBE_PAUSE_SECS } from "../../data/lessons";
import { advanceLesson, dotState, newLesson, toggleLesson, type LessonState } from "../../domain/lesson";
import type { Screen, ScreenContext } from "../activities";
import { el, parseSvg } from "../dom";
import { TUE_SVG } from "../scene-svg";
import { createShell } from "./shell";

/** Martes: «La nube», relajación guiada de 12 frases con narración y escena animada. */
export function createNubeScreen(ctx: ScreenContext): Screen {
  let state: LessonState = newLesson();
  let timer: ReturnType<typeof setTimeout> | 0 = 0;

  const sceneBox = el("div", { class: "scene", role: "img" });
  const svgEl = parseSvg(TUE_SVG);
  sceneBox.append(svgEl);
  const sit = svgEl.querySelector<SVGImageElement>("#tSit")!;
  const sky = svgEl.querySelector<SVGImageElement>("#tSky")!, grass = svgEl.querySelector<SVGImageElement>("#tGrass")!, view = svgEl.querySelector<SVGImageElement>("#tView")!;
  const cloud = svgEl.querySelector<SVGGElement>("#tCloud")!, cloudKid = svgEl.querySelector<SVGImageElement>("#tCloudKid")!;
  const dots = el("div", { class: "dots" });
  for (let i = 0; i < 12; i++) dots.append(el("span", { class: "dot" }));
  const said = el("p", { class: "said", "aria-live": "polite" });
  const btn = el("button", { class: "pbtn primary", type: "button" });
  const sh = createShell(ctx, [sceneBox, dots, said, el("div", { class: "actions" }, btn)]);

  const texts = () => sh.m.lessons.nube;
  /** El paisaje se va construyendo con lo que imagina: habitación → césped y cielo despejado (2–4) → cielo con nubes mientras flota (5–6) → paisaje completo con arcoíris (7–9) → habitación (tumbado, moviéndose despacio); solo en el último paso, sentado. */
  function frame(i: number): void {
    const [x, y, s] = NUBE_FRAMES[i]!;
    const on = (a: number, b: number): string => (i >= a && i <= b ? "1" : "0");
    sit.style.opacity = on(11, 11);
    grass.style.opacity = on(1, 3);
    sky.style.opacity = on(4, 5);
    view.style.opacity = on(6, 8);
    cloud.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    cloud.style.opacity = on(3, 8);
    cloudKid.style.opacity = on(4, 7);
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
    ctx.audio.narrate(`nube_${String(i + 1).padStart(2, "0")}`, texts()[i] ?? "", { ...sh.speech(), soft: true }, () => {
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
