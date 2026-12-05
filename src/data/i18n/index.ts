import { en } from "./en";
import { es, type Messages } from "./es";

export type Lang = "es" | "en";
export const LANGS: readonly Lang[] = ["es", "en"];
export const DEFAULT_LANG: Lang = "es";
export type { Messages };

const CATALOG: Record<Lang, Messages> = { es, en };

export const isLang = (v: unknown): v is Lang => v === "es" || v === "en";
export const messages = (lang: Lang): Messages => CATALOG[lang];

/** Sustituye marcadores {n}. Los valores se insertan como texto, no como HTML. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));
}
