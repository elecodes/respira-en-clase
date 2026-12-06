import { YOGUI_COLORS, YOGUI_POSES, YOGUI_VARIANTS } from "../../data/lessons";
import { nextPose, saysThis, shortPose } from "../../domain/yogui";
import type { Screen, ScreenContext } from "../activities";
import { el, kidImage, svg } from "../dom";
import { createShell } from "./shell";

const poseSvg = (name: string): SVGSVGElement => { const s = svg("svg", { viewBox: "-4 -6 108 106", "aria-hidden": "true" }); s.append(kidImage(name)); return s; };

/** Viernes: «Yogui dice». Modo 1: el docente pulsa y sale una postura; modo 2: los niños eligen. */
export function createYoguiScreen(ctx: ScreenContext): Screen {
  let mode: 1 | 2 = 1, trap = false, cur = -1, says = true, last = -1, streak = 0, rit = -1, variant = "";
  let timer: ReturnType<typeof setTimeout> | 0 = 0;

  const m1 = el("button", { type: "button" }), m2 = el("button", { type: "button" });
  const modes = el("div", { class: "modes" }, m1, m2);
  const kidBox = el("div", { class: "fkid" }), said = el("div", { class: "fs" }), pose = el("div", { class: "fp" }), tip = el("div", { class: "ft" });
  const card = el("div", { class: "fcard", "aria-live": "polite" }, kidBox, said, pose, tip);
  const grid = el("div", { class: "pgrid" });
  const labels: HTMLElement[] = [];
  // En la cuadrícula, las posturas con varios dibujos muestran uno distinto cada una (la niña en «niño», el niño 2 en «árbol»);
  // al tocarlas, la ficha enseña ese mismo dibujo y la miniatura pasa al siguiente.
  const thumbPick: number[] = YOGUI_POSES.map((p) => (p === "tree" ? 2 : YOGUI_VARIANTS[p] ? 1 : 0));
  const thumbName = (i: number): string => { const alt = YOGUI_VARIANTS[YOGUI_POSES[i]!]; return alt ? alt[thumbPick[i]! % alt.length]! : YOGUI_POSES[i]!; };
  YOGUI_POSES.forEach((p, i) => {
    const b = el("button", { class: "pose", type: "button" }), lab = el("span"); labels.push(lab);
    b.style.setProperty("--pc", YOGUI_COLORS[i]!); b.append(poseSvg(thumbName(i)), lab);
    b.addEventListener("click", () => {
      const shown = thumbName(i), alt = YOGUI_VARIANTS[p];
      say(i, true, shown);
      if (alt) { thumbPick[i] = (thumbPick[i]! + 1) % alt.length; b.replaceChild(poseSvg(thumbName(i)), b.firstChild!); }
    });
    grid.append(b);
  });
  const newBtn = el("button", { class: "pbtn primary", type: "button" });
  const trapBtn = el("button", { class: "pbtn trap", type: "button", "aria-pressed": "false" });
  const trapRow = el("div", { class: "vrow", style: "justify-content:center" }, trapBtn);
  const roundBtn = el("button", { class: "pbtn", type: "button" });
  const roundRow = el("div", { class: "vrow", style: "justify-content:center" }, roundBtn);
  const nextBtn = el("button", { class: "pbtn primary", type: "button" }), exitBtn = el("button", { class: "pbtn", type: "button" });
  const ritRow = el("div", { class: "actions" }, nextBtn, exitBtn);
  const sh = createShell(ctx, [modes, card, grid, el("div", { class: "actions" }, newBtn), trapRow, roundRow, ritRow]);
  /** Imagen de cada paso de la última ronda: montaña, estrella, árbol y la mano en el bolsillo con la piedrita. */
  const RIT_POSES: readonly string[] = ["mountain", "star", "tree", "pocket"];

  function paint(): void {
    const L = sh.m.days, names = sh.m.lessons.yogui;
    const inRit = rit >= 0;
    modes.hidden = inRit; roundRow.hidden = inRit; ritRow.hidden = !inRit; card.classList.toggle("ritual", inRit);
    roundBtn.textContent = L.friRound; nextBtn.textContent = rit === L.friRoundText.length - 1 ? L.friRoundEnd : L.friRoundNext; exitBtn.textContent = L.friRoundExit;
    if (inRit) {
      newBtn.hidden = true; trapRow.hidden = true; grid.hidden = true;
      card.style.setProperty("--pc", "var(--accent)"); card.classList.remove("nosays");
      said.textContent = L.friRoundStep.replace("{n}", String(rit + 1)).replace("{m}", String(L.friRoundText.length));
      pose.textContent = L.friRoundText[rit] ?? ""; tip.textContent = "";
      kidBox.replaceChildren(poseSvg(RIT_POSES[rit] ?? "mountain"));
      sh.title.textContent = L.friTitle; sh.sub.textContent = L.friSub; sh.note.textContent = L.friNote;
      return;
    }
    m1.textContent = L.friMode1; m2.textContent = L.friMode2;
    m1.setAttribute("aria-pressed", String(mode === 1)); m2.setAttribute("aria-pressed", String(mode === 2));
    newBtn.hidden = mode !== 1; trapRow.hidden = mode !== 1; grid.hidden = mode !== 2;
    newBtn.textContent = L.friNew; trapBtn.textContent = `${trap ? "✓ " : ""}${L.friTrap}`; trapBtn.setAttribute("aria-pressed", String(trap));
    labels.forEach((l, k) => { l.textContent = sh.lang === "es" ? shortPose(names[k] ?? "") : names[k] ?? ""; });
    if (cur < 0) {
      card.style.setProperty("--pc", "var(--accent)"); card.classList.remove("nosays");
      said.textContent = ""; pose.textContent = mode === 1 ? L.friStart : L.friKids; tip.textContent = "";
      kidBox.replaceChildren(poseSvg("mountain"));
    } else {
      card.style.setProperty("--pc", YOGUI_COLORS[cur]!);
      card.classList.toggle("nosays", !says);
      said.textContent = says ? L.friSays : "✋ " + L.friNoSays; pose.textContent = names[cur] ?? ""; tip.textContent = "";
      kidBox.replaceChildren(poseSvg(variant || YOGUI_POSES[cur]!));
    }
    sh.title.textContent = L.friTitle; sh.sub.textContent = L.friSub; sh.note.textContent = L.friNote;
  }
  function say(i: number, withPrefix: boolean, chosen?: string): void {
    ctx.audio.unlock(); cur = i; says = withPrefix;
    const alt = YOGUI_VARIANTS[YOGUI_POSES[i]!]; variant = chosen ?? (alt ? alt[Math.floor(Math.random() * alt.length)]! : "");
    paint();
    const L = sh.m.days, text = sh.m.lessons.yogui[i] ?? "";
    const poseSpeech = () => ctx.audio.narrate(`yogui_${YOGUI_POSES[i]}`, text, sh.speech(), () => undefined);
    if (timer) clearTimeout(timer);
    if (withPrefix) ctx.audio.narrate("yogui_prefix", L.friSays, sh.speech(), () => { timer = setTimeout(poseSpeech, 120); });
    else poseSpeech();
  }
  function ritStep(n: number): void {
    ctx.audio.unlock(); rit = n; paint();
    ctx.audio.narrate(`yogui_cierre_0${n + 1}`, sh.m.days.friRoundText[n] ?? "", sh.speech(), () => undefined);
  }
  roundBtn.addEventListener("click", () => { if (timer) clearTimeout(timer); timer = 0; cur = -1; ritStep(0); });
  nextBtn.addEventListener("click", () => { if (rit >= sh.m.days.friRoundText.length - 1) { ctx.audio.stopNarration(); rit = -1; paint(); } else ritStep(rit + 1); });
  exitBtn.addEventListener("click", () => { ctx.audio.stopNarration(); rit = -1; paint(); });
  newBtn.addEventListener("click", () => { last = nextPose(last, Math.random); const s = saysThis(trap, Math.random, streak); streak = s ? streak + 1 : 0; say(last, s); });
  trapBtn.addEventListener("click", () => { trap = !trap; streak = 0; paint(); });
  m1.addEventListener("click", () => { mode = 1; paint(); });
  m2.addEventListener("click", () => { mode = 2; paint(); });
  paint();
  return { el: sh.el, relabel(m, lang) { sh.relabelShell(m, lang); paint(); }, destroy() { ctx.audio.stopNarration(); if (timer) clearTimeout(timer); timer = 0; } };
}
