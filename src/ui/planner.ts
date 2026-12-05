import { ACTIVITIES, SUGGESTED_WEEK } from "../data/activities";
import { fmt, type Messages } from "../data/i18n";
import { DAY_INDEXES, addActivity, applySuggestion, clearPlan, doneKey, isoDay, mondayOf, progress, removeActivity, toggleDone } from "../domain/planner";
import type { Activity, DayIndex, WeekPlan } from "../domain/types";
import { el } from "./dom";
import { thumb } from "./thumbs";

export interface PlannerDeps {
  plan: WeekPlan;
  m: Messages;
  locale: string;
  now: Date;
  onChange(next: WeekPlan): void;
  onOpen(activity: Activity): void;
  /** Edición de prueba: actividades que no están incluidas (se ven con candado y abren la pantalla de desbloqueo). */
  isLocked?(id: string): boolean;
  suggestion?: Readonly<Record<number, readonly string[]>>;
  buyUrl?: string | null;
}

const byId = new Map(ACTIVITIES.map((a) => [a.id, a]));

export function activityTitle(a: Activity, m: Messages): string {
  if (a.kind === "breath") return m.breath.tabs[a.variant as keyof Messages["breath"]["tabs"]];
  const extra = (m.extra as Record<string, { title: string }>)[a.variant];
  if (extra) return extra.title;
  const d = m.days;
  return { 2: d.tueTitle, 3: d.wedTitle, 4: d.thuTitle, 5: d.friTitle, 1: "" }[a.day];
}

export function renderPlanner(root: HTMLElement, deps: PlannerDeps): void {
  // Al repintar se destruyen los controles: se recuerda cuál tenía el foco para devolvérselo (teclado y lector de pantalla).
  const focusKey = root.contains(document.activeElement) ? (document.activeElement as HTMLElement).getAttribute("data-fk") : null;
  paintPlanner(root, deps);
  if (focusKey) root.querySelector<HTMLElement>(`[data-fk="${CSS.escape(focusKey)}"]`)?.focus();
}

/** Parte «Cambiar mi semana» abierta o cerrada. Solo estado de pantalla. */
let editOpen = false;

function paintPlanner(root: HTMLElement, deps: PlannerDeps): void {
  const { plan, m, now } = deps, L = m.days;
  const mon = mondayOf(now), fri = new Date(mon); fri.setDate(fri.getDate() + 4);
  const fmtDate = (d: Date) => { try { return d.toLocaleDateString(deps.locale, { day: "numeric", month: "short" }); } catch { return isoDay(d); } };
  const prog = progress(plan);
  const todayIx = ((now.getDay() + 6) % 7) + 1;

  const bar = el("div", { class: "plan-bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(prog.pct), "aria-label": fmt(L.planProg, { d: prog.done, n: prog.total }) }, el("i"));
  (bar.firstElementChild as HTMLElement).style.width = `${prog.pct}%`;

  const top = el("div", { class: "plan-top" },
    el("div", { class: "note" }, fmt(L.planWeek, { a: fmtDate(mon), b: fmtDate(fri) })),
    bar,
    el("div", { class: "plan-count", "aria-live": "polite" }, el("span", { "aria-hidden": "true" }, "⭐ "), fmt(L.planProg, { d: prog.done, n: prog.total })));

  const board = el("div", { class: "plan-board" });
  for (const d of DAY_INDEXES) board.append(renderDay(d, d === todayIx, deps, mon));

  const edit = el("details", { class: "plan-edit" }, el("summary", { "data-fk": "edit" }, L.planEdit),
    el("div", { class: "actions" },
      button(L.planSuggest, () => deps.onChange(applySuggestion(plan, deps.suggestion ?? SUGGESTED_WEEK)), { "data-fk": "suggest" }),
      button(L.planClear, () => deps.onChange(clearPlan(plan)), { "data-fk": "clear" })),
    renderLibrary(deps));
  edit.open = editOpen;
  edit.addEventListener("toggle", () => { editOpen = edit.open; });

  root.replaceChildren(renderHero(deps, todayIx), el("h2", {}, L.planTitle), top, ...(deps.isLocked ? [renderTrialBanner(deps)] : []),
    board, edit, el("details", { class: "plan-tips" }, el("summary", {}, L.tipsTitle), el("ul", {}, ...L.tips.map((x: string) => el("li", {}, x)))),
    el("p", { class: "note" }, L.planNote));
}

/** Tarjeta grande de «hoy»: la próxima actividad sin hacer, con un solo botón para empezar. En fin de semana apunta al lunes. */
function renderHero(deps: PlannerDeps, todayIx: number): HTMLElement {
  const { plan, m } = deps, L = m.days;
  const weekend = todayIx > 5, d = (weekend ? 1 : todayIx) as DayIndex;
  const ids = plan.days[d].filter((id) => byId.has(id));
  const next = ids.find((id) => !plan.done[doneKey(id, d)]);
  const [short, theme] = L.days[d - 1] as [string, string];
  const box = el("section", { class: `hero d${d}`, "aria-label": L.planToday });
  if (!next) {
    box.append(el("div", { class: "hero-text" }, el("p", { class: "hero-kicker" }, `${short} · ${theme}`),
      el("p", { class: "hero-title" }, ids.length ? `🌟 ${L.heroAllDone}` : L.heroNone)));
    return box;
  }
  const a = byId.get(next)!, name = activityTitle(a, m), lock = deps.isLocked?.(next) ?? false;
  const go = button("", () => deps.onOpen(a), { class: "pbtn primary hero-go", "data-fk": "hero-go", "aria-label": `${L.heroStart}: ${name}` });
  go.append(el("span", { "aria-hidden": "true" }, "▶ "), L.heroStart);
  box.append(
    el("div", { class: "hero-pic" }, thumb(a)),
    el("div", { class: "hero-text" },
      el("p", { class: "hero-kicker" }, weekend ? `${L.heroRest}` : ids.length > 1 ? L.heroNext : L.heroHello),
      el("p", { class: "hero-title" }, lock ? `🔒 ${name}` : name),
      el("p", { class: "hero-theme" }, `${short} · ${theme}`),
      go));
  return box;
}

/** Día al que va lo que se elige en la biblioteca: 0 = el día propio de cada actividad. Es solo estado de pantalla. */
let target: 0 | DayIndex = 0;

function renderLibrary(deps: PlannerDeps): HTMLElement {
  const { plan, m } = deps, L = m.days;
  const seg = el("div", { class: "seg", role: "group", "aria-label": L.planTarget });
  const opts: [0 | DayIndex, string][] = [[0, L.planOwnDay], ...DAY_INDEXES.map((d): [DayIndex, string] => [d, (L.days[d - 1] as [string, string])[0]])];
  for (const [v, label] of opts) {
    const b = button(label, () => { target = v; deps.onChange(plan); }, { "aria-pressed": String(target === v), "data-fk": `tg:${v}` });
    seg.append(b);
  }
  const lib = el("section", { class: "plan-lib", "aria-label": L.planLibTitle }, el("h3", {}, L.planLibTitle), el("p", { class: "sub" }, L.planLibHint),
    el("div", { class: "vrow" }, el("span", { class: "note" }, L.planTarget), seg));
  for (const d of DAY_INDEXES) {
    const group = ACTIVITIES.filter((a) => a.day === d);
    if (!group.length) continue;
    const [short, theme] = L.days[d - 1] as [string, string];
    const chips = el("div", { class: "chips" });
    for (const a of group) {
      const day = target || a.day, on = plan.days[day].includes(a.id), name = activityTitle(a, m);
      const lock = deps.isLocked?.(a.id) ?? false;
      // Una actividad bloqueada no se añade: al tocarla se ve qué incluye el pack completo.
      const chip = button("", () => (lock ? deps.onOpen(a) : deps.onChange(on ? removeActivity(plan, day, a.id) : addActivity(plan, day, a.id))),
        lock ? { class: "pbtn chip locked", "data-fk": `lib:${a.id}` } : { class: "pbtn chip", "aria-pressed": String(on), "data-fk": `lib:${a.id}` });
      chip.append(thumb(a), el("span", {}, lock ? `🔒 ${name}` : `${on ? "✓ " : ""}${name}`, ...(lock ? [el("span", { class: "sr" }, ` (${deps.m.trial.lock})`)] : [])));
      chips.append(chip);
    }
    lib.append(el("h4", {}, `${short} · ${theme}`), chips);
  }
  return lib;
}

function button(label: string, on: () => void, extra: Record<string, string> = {}): HTMLButtonElement {
  const b = el("button", { class: "pbtn", type: "button", ...extra }, label);
  b.addEventListener("click", on);
  return b;
}

function renderDay(d: DayIndex, isToday: boolean, deps: PlannerDeps, mon: Date): HTMLElement {
  const { plan, m } = deps, L = m.days;
  const date = new Date(mon); date.setDate(date.getDate() + d - 1);
  const [short, theme] = L.days[d - 1] as [string, string];
  const head = el("h3", { class: "pday-head" }, el("span", { class: "dbubble", "aria-hidden": "true" }, String(date.getDate())), el("strong", {}, `${short} ${date.getDate()}`), el("span", { class: "theme" }, theme));
  if (isToday) head.append(el("span", { class: "badge" }, L.planToday));
  const tiles = el("div", { class: "pday-tiles" });
  const box = el("section", { class: `pday d${d}` + (isToday ? " today" : ""), "aria-label": `${short} ${date.getDate()}` }, head, tiles);

  for (const id of plan.days[d]) {
    const a = byId.get(id); if (!a) continue;
    const name = activityTitle(a, m), isDone = !!plan.done[doneKey(id, d)];
    const cb = el("input", { type: "checkbox", checked: isDone, "data-fk": `cb:${id}@${d}` });
    cb.checked = isDone;
    cb.addEventListener("change", () => deps.onChange(toggleDone(plan, d, id, cb.checked)));
    const lock = deps.isLocked?.(id) ?? false;
    const open = button("", () => deps.onOpen(a), { class: "tile-open", "data-fk": `open:${id}@${d}`, "aria-label": `${L.planOpen}: ${name}` });
    open.append(thumb(a), el("span", {}, lock ? `🔒 ${name}` : name, ...(lock ? [el("span", { class: "sr" }, ` (${m.trial.lock})`)] : [])));
    const rm = button("✕", () => deps.onChange(removeActivity(plan, d, id)), { class: "tile-rm", "aria-label": `${L.planRemove}: ${name}`, title: L.planRemove, "data-fk": `rm:${id}@${d}` });
    tiles.append(el("div", { class: "pitem tile" + (isDone ? " done" : "") }, rm, open, el("label", { class: "tile-done" }, cb, el("span", {}, L.planDone))));
  }
  // «+»: lleva a la biblioteca con este día ya elegido como destino.
  tiles.append(button("", () => { target = d; deps.onChange(plan); document.querySelector<HTMLElement>(".plan-lib")?.scrollIntoView({ block: "start", behavior: "smooth" }); },
    { class: "tile-add", "aria-label": `${L.planAdd} · ${short}`, "data-fk": `add:${d}` }, ) );
  tiles.lastElementChild!.append(el("span", { class: "plus", "aria-hidden": "true" }, "+"), el("span", {}, plan.days[d].length ? L.planAdd : L.planEmpty));
  return box;
}

function renderTrialBanner(deps: PlannerDeps): HTMLElement {
  const t = deps.m.trial, vars = { free: ACTIVITIES.filter((a) => !(deps.isLocked?.(a.id) ?? false)).length, total: ACTIVITIES.length };
  const box = el("aside", { class: "trial-banner", "aria-label": t.bannerTitle }, el("strong", {}, t.bannerTitle), el("p", {}, fmt(t.bannerText, vars)));
  box.append(deps.buyUrl ? el("a", { class: "pbtn primary", href: deps.buyUrl, target: "_blank", rel: "noopener noreferrer" }, t.buy) : el("span", { class: "note" }, t.soon));
  return box;
}
