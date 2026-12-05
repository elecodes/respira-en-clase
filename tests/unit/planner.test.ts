import { describe, expect, it } from "vitest";
import { addActivity, applySuggestion, clearPlan, emptyPlan, isoDay, mondayOf, progress, removeActivity, rollWeek, toggleDone } from "../../src/domain/planner";
import { SUGGESTED_WEEK, ACTIVITIES } from "../../src/data/activities";
import { parsePlan } from "../../src/infra/storage";

const sun = new Date(2026, 10, 22); // domingo 22 nov 2026
const ids = new Set(ACTIVITIES.map((a) => a.id));

describe("semana", () => {
  it("el lunes de un domingo es el lunes anterior", () => expect(isoDay(mondayOf(sun))).toBe("2026-11-16"));
  it("el lunes de un lunes es él mismo", () => expect(isoDay(mondayOf(new Date(2026, 10, 16)))).toBe("2026-11-16"));
  it("cruza fin de año", () => expect(isoDay(mondayOf(new Date(2027, 0, 1)))).toBe("2026-12-28"));
  it("semana nueva: conserva plan y limpia marcas", () => {
    let p = addActivity(emptyPlan(sun), 2, "tue:nube");
    p = toggleDone(p, 2, "tue:nube", true);
    const next = rollWeek(p, new Date(2026, 10, 23));
    expect(next.wk).toBe("2026-11-23");
    expect(next.days[2]).toEqual(["tue:nube"]);
    expect(next.done).toEqual({});
  });
});

describe("plan", () => {
  it("no duplica actividades en un día", () => {
    const p = addActivity(addActivity(emptyPlan(sun), 1, "mon:star"), 1, "mon:star");
    expect(p.days[1]).toEqual(["mon:star"]);
  });
  it("quitar una actividad borra su marca", () => {
    let p = toggleDone(addActivity(emptyPlan(sun), 1, "mon:star"), 1, "mon:star", true);
    p = removeActivity(p, 1, "mon:star");
    expect(p.days[1]).toEqual([]); expect(p.done).toEqual({});
  });
  it("es inmutable", () => {
    const p = emptyPlan(sun); addActivity(p, 1, "mon:star");
    expect(p.days[1]).toEqual([]);
  });
  it("progreso", () => {
    let p = applySuggestion(emptyPlan(sun), SUGGESTED_WEEK);
    expect(progress(p)).toEqual({ done: 0, total: 6, pct: 0 });
    p = toggleDone(toggleDone(p, 1, "mon:flower", true), 2, "tue:nube", true);
    expect(progress(p)).toEqual({ done: 2, total: 6, pct: 33 });
    expect(progress(clearPlan(p)).total).toBe(0);
  });
  it("el plan sugerido solo usa actividades del catálogo", () => {
    for (const l of Object.values(SUGGESTED_WEEK)) for (const id of l) expect(ids.has(id)).toBe(true);
  });
});

describe("storage: entrada no confiable", () => {
  it("rechaza basura", () => {
    for (const raw of [null, "", "{", "[]", "null", '{"wk":5}', '{"wk":"x","days":{}}', "x".repeat(30000)])
      expect(parsePlan(raw, ids)).toBeNull();
  });
  it("descarta ids desconocidos, duplicados y marcas raras", () => {
    const raw = JSON.stringify({ wk: "2026-11-16", days: { 1: ["mon:star", "mon:star", "<img onerror=x>"], 9: ["a"] }, done: { "mon:star@1": true, "../x": true } });
    const p = parsePlan(raw, ids)!;
    expect(p.days[1]).toEqual(["mon:star"]);
    expect(p.done).toEqual({ "mon:star@1": true });
  });
});
