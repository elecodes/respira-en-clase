import { SEMAFORO_POSES } from "../../data/extra";
import { fmt } from "../../data/i18n";
import { nextTurn, type Turn } from "../../domain/semaforo";
import type { Screen, ScreenContext } from "../activities";
import { el, parseSvg } from "../dom";
import { createShell } from "./shell";

const LIGHT = '<svg viewBox="0 0 60 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="8" y="4" width="44" height="122" rx="12" fill="#2b3a3a"/>'
  + '<circle class="l red" cx="30" cy="32" r="14"/><circle class="l yellow" cx="30" cy="65" r="14"/><circle class="l green" cx="30" cy="98" r="14"/></svg>';
const COLORS = { red: "#e0463d", yellow: "#f2c230", green: "#3fae5a" } as const;

/** Viernes: «Semáforo yoga». Verde caminar, amarillo correr, rojo congelados en una postura. */
export function createSemaforoScreen(ctx: ScreenContext): Screen {
  let turn: Turn | null = null, lastPose = -1;
  const box = el("div", { class: "scene lightbox", role: "img" }), svgEl = parseSvg(LIGHT);
  box.append(svgEl);
  const lamps = { red: svgEl.querySelector<SVGElement>(".red")!, yellow: svgEl.querySelector<SVGElement>(".yellow")!, green: svgEl.querySelector<SVGElement>(".green")! };
  const said = el("p", { class: "said", "aria-live": "polite" }), btn = el("button", { class: "pbtn primary", type: "button" });
  const sh = createShell(ctx, [box, said, el("div", { class: "actions" }, btn)]);
  const L = () => sh.m.extra.semaforo;

  function phrase(): string {
    const t = L();
    if (!turn) return t.start;
    if (turn.light === "green") return t.green;
    if (turn.light === "yellow") return t.yellow;
    return turn.pose === null ? t.red : fmt(t.redPose, { pose: t.poseWord[turn.pose] ?? "" });
  }
  function paint(): void {
    const t = L();
    sh.title.textContent = t.title; sh.sub.textContent = t.sub; sh.note.textContent = t.note; btn.textContent = t.btn;
    (Object.keys(lamps) as (keyof typeof lamps)[]).forEach((k) => { lamps[k].setAttribute("fill", turn?.light === k ? COLORS[k] : "#4a5757"); });
    said.textContent = phrase();
    box.setAttribute("aria-label", turn ? phrase() : t.title);
  }
  btn.addEventListener("click", () => {
    ctx.audio.unlock();
    turn = nextTurn(turn, lastPose, Math.random, SEMAFORO_POSES);
    if (turn.pose !== null) lastPose = turn.pose;
    paint();
    const id = turn.light === "red" ? `semaforo_red_${turn.pose ?? 0}` : `semaforo_${turn.light}`;
    ctx.audio.narrate(id, phrase(), sh.speech(), () => undefined);
  });
  paint();
  return { el: sh.el, relabel(m, lang) { sh.relabelShell(m, lang); paint(); }, destroy() { ctx.audio.stopNarration(); } };
}
