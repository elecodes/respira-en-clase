/** Ediciones de la app: «full» tiene todo; «trial» solo las actividades gratuitas (una por día). */
export type Edition = "full" | "trial";

/** ¿Se puede abrir esta actividad? `unlocked` es el hueco para una futura licencia de pago (ver docs/HOJA-DE-RUTA.md). */
export function isUnlocked(id: string, edition: Edition, freeIds: readonly string[], unlocked = false): boolean {
  return edition === "full" || unlocked || freeIds.includes(id);
}

/** Acepta solo una dirección https sin usuario ni contraseña; todo lo demás se descarta (el valor llega de la configuración de build). */
export function parseBuyUrl(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.length > 300) return null;
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && !u.username && !u.password ? u.href : null;
  } catch { return null; }
}
