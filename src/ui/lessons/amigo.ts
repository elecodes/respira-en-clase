import { cleanWhisper } from "../../domain/yogui";
import type { Screen, ScreenContext } from "../activities";
import { el, parseSvg } from "../dom";
import { PEBBLE_SVG } from "../pebble-svg";
import { createShell } from "./shell";

/** Miércoles: «Amigo de las preocupaciones». Escribe una preocupación y la piedra «se la lleva». Nada se guarda ni se envía. */
export function createAmigoScreen(ctx: ScreenContext): Screen {
  let timer: ReturnType<typeof setTimeout> | 0 = 0;
  const matsTitle = el("h3"), mats = el("ul"), howTitle = el("h3"), craft = el("ol"), music = el("p", { class: "note" });
  const guide = el("div", { style: "width:100%" }, matsTitle, mats, howTitle, craft, music);
  const digital = el("h3");
  const fly = el("div", { class: "fly", "aria-hidden": "true" });
  const pebble = el("div", { class: "pebble" }, fly, parseSvg(PEBBLE_SVG));
  const thanks = el("div", { class: "say", "aria-live": "polite" });
  const input = el("textarea", { rows: "2", maxlength: "200", autocomplete: "off" });
  const btn = el("button", { class: "pbtn primary", type: "button" });
  const hint = el("p", { class: "note" });
  const sh = createShell(ctx, [guide, digital, pebble, thanks, input, el("div", { class: "actions" }, btn), hint], () => undefined, false);

  function paint(): void {
    const L = sh.m.days;
    sh.title.textContent = L.wedTitle; sh.sub.textContent = L.wedSub; sh.note.textContent = L.wedNote;
    matsTitle.textContent = L.wedMat; howTitle.textContent = L.wedSteps; music.textContent = L.wedMusic;
    mats.replaceChildren(...L.mats.map((t) => el("li", {}, t))); craft.replaceChildren(...L.craft.map((t) => el("li", {}, t)));
    digital.textContent = L.wedDigital; input.placeholder = L.wedPh; input.setAttribute("aria-label", L.wedPh); btn.textContent = L.wedBtn; hint.textContent = L.wedHint;
  }
  function whisper(): void {
    const text = cleanWhisper(input.value);
    if (!text) return;
    input.value = "";
    fly.textContent = text; fly.className = "fly"; void fly.offsetWidth; fly.className = "fly go";
    thanks.textContent = sh.m.days.wedThanks; thanks.className = "say show";
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => { thanks.className = "say"; fly.className = "fly"; fly.textContent = ""; }, 5200);
  }
  btn.addEventListener("click", whisper);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); whisper(); } });
  paint();
  return { el: sh.el, relabel(m, lang) { sh.relabelShell(m, lang); paint(); }, destroy() { if (timer) clearTimeout(timer); timer = 0; } };
}
