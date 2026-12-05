import { ACTIVITIES } from "../data/activities";
import { FREE_IDS } from "../data/edition";
import { fmt, type Messages } from "../data/i18n";
import type { Activity } from "../domain/types";
import { BUY_URL } from "../infra/edition";
import type { Screen, ScreenContext } from "./activities";
import { el } from "./dom";
import { activityTitle } from "./planner";

/** Pantalla que se ve al abrir una actividad del pack completo en la edición de prueba. */
export function createLockedScreen(a: Activity, ctx: ScreenContext): Screen {
  const back = el("button", { class: "pbtn", type: "button" });
  back.addEventListener("click", () => ctx.onBack());
  const title = el("h2"), body = el("p", { class: "sub" }), inc = el("p", { class: "note" }), perks = el("ul"), cta = el("div", { class: "actions" });
  const root = el("section", { class: "card locked" }, back, title, body, inc, perks, cta);
  function paint(m: Messages, lang: string): void {
    const t = m.trial, vars = { total: ACTIVITIES.length, free: FREE_IDS.length };
    back.textContent = lang === "es" ? "← Semana" : "← Week";
    title.textContent = `🔒 ${activityTitle(a, m)}`;
    body.textContent = fmt(t.lockedBody, { name: activityTitle(a, m) });
    inc.textContent = t.includes;
    perks.replaceChildren(...t.perks.map((p) => el("li", {}, fmt(p, vars))));
    if (BUY_URL) cta.replaceChildren(el("a", { class: "pbtn primary", href: BUY_URL, target: "_blank", rel: "noopener noreferrer" }, t.buy));
    else cta.replaceChildren(el("p", { class: "note" }, t.soon));
  }
  paint(ctx.m, ctx.lang);
  return { el: root, relabel(m, lang) { paint(m, lang); }, destroy() { /* nada */ } };
}
