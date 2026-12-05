import type { DayIndex, WeekPlan } from "./types";

export const DAY_INDEXES: readonly DayIndex[] = [1, 2, 3, 4, 5];

export function mondayOf(d: Date): Date {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}

export function isoDay(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const emptyDays = (): WeekPlan["days"] => ({ 1: [], 2: [], 3: [], 4: [], 5: [] });

export function emptyPlan(now: Date): WeekPlan {
  return { wk: isoDay(mondayOf(now)), days: emptyDays(), done: {} };
}

/** Si la semana guardada no es la actual, conserva el plan y limpia las marcas. */
export function rollWeek(plan: WeekPlan, now: Date): WeekPlan {
  const wk = isoDay(mondayOf(now));
  return plan.wk === wk ? plan : { ...plan, wk, done: {} };
}

export const doneKey = (id: string, day: DayIndex): string => `${id}@${day}`;

export function addActivity(plan: WeekPlan, day: DayIndex, id: string): WeekPlan {
  if (plan.days[day].includes(id)) return plan;
  return { ...plan, days: { ...plan.days, [day]: [...plan.days[day], id] } };
}

export function removeActivity(plan: WeekPlan, day: DayIndex, id: string): WeekPlan {
  const done = { ...plan.done };
  delete done[doneKey(id, day)];
  return { ...plan, days: { ...plan.days, [day]: plan.days[day].filter((x) => x !== id) }, done };
}

export function toggleDone(plan: WeekPlan, day: DayIndex, id: string, value: boolean): WeekPlan {
  const done = { ...plan.done };
  if (value) done[doneKey(id, day)] = true; else delete done[doneKey(id, day)];
  return { ...plan, done };
}

export function applySuggestion(plan: WeekPlan, suggestion: Readonly<Record<number, readonly string[]>>): WeekPlan {
  const days = emptyDays();
  for (const d of DAY_INDEXES) days[d] = [...(suggestion[d] ?? [])];
  return { ...plan, days, done: {} };
}

export function clearPlan(plan: WeekPlan): WeekPlan {
  return { ...plan, days: emptyDays(), done: {} };
}

export function progress(plan: WeekPlan): { done: number; total: number; pct: number } {
  let total = 0, done = 0;
  for (const d of DAY_INDEXES) for (const id of plan.days[d]) { total++; if (plan.done[doneKey(id, d)]) done++; }
  return { done, total, pct: total ? Math.round((100 * done) / total) : 0 };
}
