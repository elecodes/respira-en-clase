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
  const bg = svgEl.querySelector<SVGImageElement>("#tBg")!;
  const cloud = svgEl.querySelector<SVGGElement>("#tCloud")!, cloudKid = svgEl.querySelector<SVGImageElement>("#tCloudKid")!;
  const dots = el("div", { class: "dots" });
  for (let i = 0; i < 12; i++) dots.append(el("span", { class: "dot" }));
  const said = el("p", { class: "said", "aria-live": "polite" });
  const btn = el("button", { class: "pbtn primary", type: "button" });
  const sh = createShell(ctx, [sceneBox, dots, said, el("div", { class: "actions" }, btn)]);

  const texts = () => sh.m.lessons.nube;
  /** Habitación (pasos 1, 10–12) → paisaje imaginado con la nube sola (2–4) → nube con el niño (5–8) → vuelta a la habitación. */
  function frame(i: number): void {
    const [x, y, s] = NUBE_FRAMES[i]!;
    sit.style.opacity = i >= 10 ? "1" : "0"; // al despertar, el niño se sienta en la esterilla
    const imagining = i >= 1 && i <= 7;
    bg.style.opacity = imagining ? "1" : "0";
    cloud.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    cloud.style.opacity = i >= 3 && i <= 7 ? "1" : "0";
    cloudKid.style.opacity = i >= 4 && i <= 7 ? "1" : "0";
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
