import type { BreathKind } from "./breathing";

/** Cuántas vueltas tiene un «ciclo completo» de cada respiración (para el contador); 0 = sigue sin límite. */
export const ROUND_CYCLE: Readonly<Partial<Record<BreathKind, number>>> = { star: 5, rainbow: 7, fingers: 5 };

export interface RoundLabel { n: number; index: number }

/** Número visible (empieza en 1) y posición (empieza en 0) de la vuelta `cycle`. */
export function roundLabel(kind: BreathKind, cycle: number): RoundLabel {
  const size = ROUND_CYCLE[kind];
  const c = Number.isFinite(cycle) ? Math.max(0, Math.floor(cycle)) : 0;
  const index = size ? c % size : c;
  return { n: index + 1, index };
}
