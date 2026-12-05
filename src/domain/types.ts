export type DayIndex = 1 | 2 | 3 | 4 | 5;
export type ActivityKind = "breath" | "relax" | "create" | "move" | "play";

export interface Activity {
  readonly id: string;
  readonly day: DayIndex;
  readonly kind: ActivityKind;
  readonly variant: string;
}

/** Plan semanal. `wk` = lunes de la semana (YYYY-MM-DD). `done` guarda "id@día". */
export interface WeekPlan {
  wk: string;
  days: Record<DayIndex, string[]>;
  done: Record<string, true>;
}
