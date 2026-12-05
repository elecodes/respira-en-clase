import type { KeyValueStore } from "./storage";

export const MAX_NOTES = 60;
export const MAX_NOTE_CHARS = 120;
const KEY = "respira-gratitud";

/** Limpia un mensaje: sin espacios sobrantes y a 120 caracteres. Vacío → null. */
export function cleanNote(raw: string): string | null {
  const t = raw.replace(/\s+/g, " ").trim().slice(0, MAX_NOTE_CHARS);
  return t === "" ? null : t;
}

/** Lo guardado es entrada no confiable (ADR-0005): solo textos, acotados en número y longitud. */
export function parseNotes(raw: string | null): string[] {
  if (!raw || raw.length > 20000) return [];
  try {
    const v = JSON.parse(raw) as unknown;
    if (!Array.isArray(v)) return [];
    const out: string[] = [];
    for (const x of v) { if (typeof x !== "string") continue; const c = cleanNote(x); if (c) out.push(c); if (out.length >= MAX_NOTES) break; }
    return out;
  } catch { return []; }
}
export const loadNotes = (s: KeyValueStore): string[] => parseNotes(s.getItem(KEY));
export function saveNotes(s: KeyValueStore, notes: readonly string[]): void { try { s.setItem(KEY, JSON.stringify(notes.slice(0, MAX_NOTES))); } catch { /* sin espacio: se ignora */ } }
