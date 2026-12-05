import { fmt } from "../../data/i18n";
import { MAX_NOTE_CHARS, cleanNote, loadNotes, saveNotes } from "../../infra/gratitude";
import type { Screen, ScreenContext } from "../activities";
import { el, parseSvg } from "../dom";
import { createShell } from "./shell";

const JAR = '<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="30" y="6" width="40" height="12" rx="4" fill="#e39b1e"/><path d="M32 18 h36 v8 q14 6 14 22 v58 q0 8 -8 8 h-48 q-8 0 -8 -8 v-58 q0 -16 14 -22z" fill="#fff3cf" fill-opacity=".7" stroke="#d9a21b" stroke-width="3"/><g class="slips"></g></svg>';

/** Miércoles: «Jarrón de la Gratitud». Mensajes en el bote, guardados solo en este dispositivo (validados al leer). */
export function createGratitudScreen(ctx: ScreenContext): Screen {
  let notes = loadNotes(ctx.store), reading = -1;
  const box = el("div", { class: "scene jarbox", role: "img" }), svgEl = parseSvg(JAR);
  box.append(svgEl);
  const slips = svgEl.querySelector<SVGGElement>(".slips")!;
  const input = el("input", { type: "text", maxlength: String(MAX_NOTE_CHARS), autocomplete: "off" }), add = el("button", { class: "pbtn primary", type: "submit" });
  const form = el("form", { class: "vrow" }, input, add);
  const count = el("p", { class: "note", "aria-live": "polite" }), thanks = el("p", { class: "said", "aria-live": "polite", style: "min-height:1.6em" });
  const open = el("button", { class: "pbtn", type: "button" }), clear = el("button", { class: "pbtn", type: "button" });
  const sure = el("span", { class: "vrow" }), yes = el("button", { class: "pbtn", type: "button" }), no = el("button", { class: "pbtn", type: "button" });
  sure.append(yes, no); sure.hidden = true;
  const note = el("blockquote", { class: "said", "aria-live": "polite" }), more = el("button", { class: "pbtn", type: "button" }), close = el("button", { class: "pbtn", type: "button" }), pos = el("p", { class: "note" });
  const reader = el("div", { class: "vrow", style: "flex-direction:column;align-items:center" }, pos, note, el("div", { class: "actions" }, more, close));
  reader.hidden = true;
  const hint = el("p", { class: "note" }), sheetBox = el("details", { class: "sheet" });
  const sh = createShell(ctx, [box, form, thanks, count, el("div", { class: "actions" }, open, clear), sure, reader, hint, sheetBox], () => undefined, false);

  const L = () => sh.m.extra.gratitud;
  function drawSlips(): void {
    slips.replaceChildren();
    const n = Math.min(notes.length, 18);
    for (let k = 0; k < n; k++) {
      const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      const x = 36 + ((k * 23) % 26), y = 100 - Math.floor(k / 3) * 9 - (k % 3) * 1.5;
      r.setAttribute("x", String(x)); r.setAttribute("y", String(y)); r.setAttribute("width", "14"); r.setAttribute("height", "7"); r.setAttribute("rx", "1.5");
      r.setAttribute("fill", ["#f6c531", "#e8647c", "#59b36f", "#3fa7d6", "#8e6fd1"][k % 5]!); r.setAttribute("transform", `rotate(${((k * 29) % 30) - 15} ${x + 7} ${y + 3})`);
      slips.append(r);
    }
  }
  function paint(): void {
    const t = L();
    sh.title.textContent = t.title; sh.sub.textContent = t.sub; sh.note.textContent = t.note;
    input.setAttribute("placeholder", t.ph); input.setAttribute("aria-label", t.ph); add.textContent = t.add;
    count.textContent = notes.length ? fmt(t.count, { n: notes.length }) : t.empty;
    open.textContent = t.open; clear.textContent = t.clear; yes.textContent = t.yes; no.textContent = t.no;
    more.textContent = t.nextMsg; close.textContent = t.close; hint.textContent = t.hint;
    open.disabled = clear.disabled = notes.length === 0;
    box.setAttribute("aria-label", t.title);
    reader.hidden = reading < 0;
    if (reading >= 0) { note.textContent = notes[reading] ?? ""; pos.textContent = fmt(t.msgOf, { n: reading + 1, m: notes.length }); more.hidden = notes.length < 2; }
    sheetBox.replaceChildren(el("summary", {}, t.sheet.title), el("h4", {}, sh.m.days.wedMat), el("ul", {}, ...t.sheet.materials.map((x) => el("li", {}, x))), el("ol", {}, ...t.sheet.how.map((x) => el("li", {}, x))));
    drawSlips();
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const c = cleanNote(input.value); if (!c) return;
    notes = [...notes, c]; saveNotes(ctx.store, notes); input.value = ""; reading = -1; thanks.textContent = L().added; paint(); input.focus();
  });
  open.addEventListener("click", () => { thanks.textContent = ""; reading = notes.length ? Math.floor(Math.random() * notes.length) : -1; paint(); });
  more.addEventListener("click", () => { reading = notes.length > 1 ? (reading + 1 + Math.floor(Math.random() * (notes.length - 1))) % notes.length : reading; paint(); });
  close.addEventListener("click", () => { reading = -1; paint(); });
  clear.addEventListener("click", () => { sure.hidden = false; thanks.textContent = L().confirm; yes.focus(); });
  yes.addEventListener("click", () => { notes = []; saveNotes(ctx.store, notes); reading = -1; sure.hidden = true; thanks.textContent = ""; paint(); });
  no.addEventListener("click", () => { sure.hidden = true; thanks.textContent = ""; clear.focus(); });
  paint();
  return { el: sh.el, relabel(m, lang) { sh.relabelShell(m, lang); paint(); }, destroy() { /* nada que liberar */ } };
}
