import "../ui/styles.css";
import { ACTIVITIES } from "../data/activities";
import { FREE_IDS, suggestedWeek } from "../data/edition";
import { DEFAULT_LANG, LANGS, isLang, messages, type Lang } from "../data/i18n";
import { applySuggestion, emptyPlan, rollWeek } from "../domain/planner";
import type { Activity, WeekPlan } from "../domain/types";
import { isUnlocked } from "../domain/entitlements";
import { createAudio } from "../infra/audio";
import { BUY_URL, EDITION, FEEDBACK_URL } from "../infra/edition";
import { registerServiceWorker } from "../infra/pwa";
import { parsePlan, safeStore } from "../infra/storage";
import { openActivity, type Screen } from "../ui/activities";
import { el, svg } from "../ui/dom";
import { renderPlanner } from "../ui/planner";

const store = safeStore();
const audio = createAudio();
const KNOWN = new Set(ACTIVITIES.map((a) => a.id));
const savedLang = store.getItem("respira-lang");
let lang: Lang = isLang(savedLang) ? savedLang : DEFAULT_LANG;
let plan: WeekPlan = rollWeek(parsePlan(store.getItem("respira-plan"), KNOWN) ?? applySuggestion(emptyPlan(new Date()), suggestedWeek(EDITION)), new Date());
let screen: Screen | null = null;

const root = document.getElementById("app");
if (!root) throw new Error("Falta #app");

const langBtns = LANGS.map((l) => {
  const b = el("button", { type: "button", "aria-pressed": "false" }, l.toUpperCase());
  b.addEventListener("click", () => { lang = l; store.setItem("respira-lang", l); refresh(); });
  return b;
});
const head = el("div", { class: "head" }, el("h1", {}, "Respira en clase"), el("div", { class: "lang", role: "group", "aria-label": "Idioma / Language" }, ...langBtns));
const body = el("div", { class: "body" });
const creditsSummary = el("summary", {}), creditsText = el("p", { class: "note" });
const credits = el("details", { class: "credits" }, creditsSummary, creditsText);
const logo = el("img", { class: "logo-banner", src: "img/logo.webp", width: "902", height: "455", alt: "" });
/** Cuestionario de comentarios (edición de prueba): una tarjeta bien visible al final de todas las pantallas. */
/** Globo de diálogo con una hojita: «cuéntanos». Dibujado con formas simples, sin emoji. */
function surveyIcon(): SVGSVGElement {
  const s = svg("svg", { viewBox: "0 0 64 64", width: 64, height: 64 });
  svg("path", { d: "M12 10h40a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H34L20 58V48h-8a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z", fill: "currentColor" }, s);
  svg("path", { d: "M32 40V26", stroke: "var(--survey-bg)", "stroke-width": 3, "stroke-linecap": "round", fill: "none" }, s);
  svg("path", { d: "M32 31c-7 0-10-4-10-9 6 0 10 3 10 9zM32 28c0-5 3-8 9-8 0 5-3 8-9 8z", fill: "var(--survey-bg)" }, s);
  return s;
}
const surveyTitle = el("h2", {}), surveyText = el("p", {});
const feedback = FEEDBACK_URL ? el("a", { class: "pbtn primary feedback", href: FEEDBACK_URL, target: "_blank", rel: "noopener noreferrer" }) : null;
const survey = feedback ? el("aside", { class: "survey" }, el("span", { class: "survey-ico", "aria-hidden": "true" }, surveyIcon()), el("div", { class: "survey-body" }, surveyTitle, surveyText, feedback)) : null;
root.replaceChildren(head, logo, body, ...(survey ? [survey] : []), credits);

function setPlan(next: WeekPlan): void { plan = next; store.setItem("respira-plan", JSON.stringify(plan)); showPlan(); }

/** Al cambiar de pantalla el foco pasa al título, para que teclado y lector de pantalla no se queden «en el vacío». */
function focusHeading(): void {
  const h = body.querySelector<HTMLElement>("h2");
  if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
}

function closeScreen(): void { screen?.destroy(); screen = null; }

function open(a: Activity): void {
  closeScreen();
  const s = openActivity(a, { m: messages(lang), lang, audio, store, onBack: () => { closeScreen(); showPlan(); focusHeading(); window.scrollTo(0, 0); } });
  if (s) { screen = s; body.replaceChildren(s.el); focusHeading(); } else showPlan();
  window.scrollTo(0, 0);
}

// La vista del plan se crea una vez y se repinta por dentro: así el foco del teclado no se pierde al marcar, añadir o quitar.
const planCard = el("section", { class: "card" });
const planView = el("div", { class: "plan-view" }, planCard);

function showPlan(): void {
  const m = messages(lang);
  renderPlanner(planCard, { plan, m, locale: lang === "es" ? "es-ES" : "en-GB", now: new Date(), onChange: setPlan, onOpen: open,
    ...(EDITION === "trial" ? { isLocked: (id: string) => !isUnlocked(id, EDITION, FREE_IDS), suggestion: suggestedWeek(EDITION), buyUrl: BUY_URL } : {}) });
  if (body.firstElementChild !== planView) body.replaceChildren(planView);
}

function refresh(): void {
  document.documentElement.lang = lang;
  logo.alt = lang === "es" ? "Logotipo: tres niños sentados que representan pensamientos, palabras y acciones amables" : "Logo: three seated children for kind thoughts, kind speech and kind actions";
  if (feedback) {
    surveyTitle.textContent = lang === "es" ? "¿Nos ayudas a mejorarla?" : "Will you help us improve it?";
    surveyText.textContent = lang === "es" ? "Responde un cuestionario de unos 3 minutos. Tus respuestas deciden qué arreglamos primero y qué actividades llegan después." : "Answer a short survey (about 3 minutes). Your answers decide what we fix first and which activities come next.";
    feedback.textContent = lang === "es" ? "Responder el cuestionario" : "Answer the survey";
  }
  creditsSummary.textContent = lang === "es" ? "Créditos y licencias" : "Credits and licences";
  creditsText.textContent = messages(lang).breath.foot;
  LANGS.forEach((l, i) => langBtns[i]!.setAttribute("aria-pressed", String(l === lang)));
  if (screen) screen.relabel(messages(lang), lang); else showPlan();
}

refresh();
const fromHash = ACTIVITIES.find((a) => `#${a.id}` === location.hash);
if (fromHash) open(fromHash);

if (import.meta.env.PROD) registerServiceWorker();
