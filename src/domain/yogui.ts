import { YOGUI_POSES } from "../data/lessons";

/** Elige la siguiente postura sin repetir la anterior. `rand` devuelve [0,1) (se inyecta para poder probar). */
export function nextPose(last: number, rand: () => number, total: number = YOGUI_POSES.length): number {
  if (total <= 1) return 0;
  let i = Math.floor(rand() * total);
  if (i === last) i = (i + 1 + Math.floor(rand() * (total - 1))) % total;
  return i;
}

/** Tras tantas posturas seguidas con «Yogui dice», con la trampa activada la siguiente sale sin él. */
export const MAX_SAYS_STREAK = 3;

/**
 * Con la trampa activada, ~40 % de las veces NO se dice «Yogui dice» (hay que quedarse quieto), y nunca
 * pasan más de `MAX_SAYS_STREAK` seguidas con él: así la trampa se nota siempre. `streak` = veces seguidas que sí se dijo.
 */
export const saysThis = (trap: boolean, rand: () => number, streak = 0): boolean => !(trap && (streak >= MAX_SAYS_STREAK || rand() < 0.4));

/** Recorta la frase del amigo de las preocupaciones: sin espacios sobrantes y a 200 caracteres. Vacío → null. */
export function cleanWhisper(raw: string): string | null {
  const t = raw.trim().slice(0, 200);
  return t === "" ? null : t;
}

/** Nombre corto para los botones del modo «niños»: sin «Postura de(l/la)». */
export const shortPose = (name: string): string => name.replace(/^Postura (?:de la|del|de) /, "");
