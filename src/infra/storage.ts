import type { DayIndex, WeekPlan } from "../domain/types";

/** Lo leído de localStorage es entrada no confiable: se valida (OWASP A08, ADR-0005). */
export function parsePlan(raw: string | null, knownIds: ReadonlySet<string>): WeekPlan | null {
  if (!raw || raw.length > 20_000) return null;
  let v: unknown;
  try { v = JSON.parse(raw); } catch { return null; }
  if (typeof v !== "object" || v === null) return null;
  const o = v as { wk?: unknown; days?: unknown; done?: unknown };
  if (typeof o.wk !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(o.wk)) return null;
  if (typeof o.days !== "object" || o.days === null) return null;
  const days = { 1: [], 2: [], 3: [], 4: [], 5: [] } as Record<DayIndex, string[]>;
  for (const d of [1, 2, 3, 4, 5] as DayIndex[]) {
    const list = (o.days as Record<string, unknown>)[String(d)];
    if (list === undefined) continue;
    if (!Array.isArray(list)) return null;
    days[d] = [...new Set(list.filter((x): x is string => typeof x === "string" && knownIds.has(x)))];
  }
  const done: Record<string, true> = {};
  if (typeof o.done === "object" && o.done !== null)
    for (const k of Object.keys(o.done)) if (/^[a-z]+:[a-z]+@[1-5]$/.test(k)) done[k] = true;
  return { wk: o.wk, days, done };
}

export interface KeyValueStore { getItem(k: string): string | null; setItem(k: string, v: string): void }

export function safeStore(): KeyValueStore {
  try { const s = window.localStorage; s.getItem("_"); return s; }
  catch { const m = new Map<string, string>(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v) }; }
}
