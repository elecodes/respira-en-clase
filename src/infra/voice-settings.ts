import type { Lang } from "../data/i18n";
import type { KeyValueStore } from "./storage";

export interface VoiceSettings { on: boolean; count: boolean; rate: number; appRate: number; names: Record<Lang, string> }
export const DEFAULT_VOICE: VoiceSettings = { on: true, count: false, rate: 0.9, appRate: 1, names: { es: "", en: "" } };
const KEY = "respira-voz"; // mismo formato que el prototipo, para compartir los ajustes

/** Lo guardado es entrada no confiable: se acota y se limpia (ADR-0005). */
export function parseVoice(raw: string | null): VoiceSettings {
  if (!raw || raw.length > 2000) return DEFAULT_VOICE;
  try {
    const o = JSON.parse(raw) as Record<string, unknown>;
    const rate = typeof o.rate === "number" && Number.isFinite(o.rate) ? Math.max(0.5, Math.min(1.5, o.rate)) : DEFAULT_VOICE.rate;
    const appRate = typeof o.appRate === "number" && Number.isFinite(o.appRate) ? Math.max(0.7, Math.min(1.3, o.appRate)) : DEFAULT_VOICE.appRate;
    const names = (o.names ?? {}) as Record<string, unknown>;
    const nm = (k: string) => (typeof names[k] === "string" ? (names[k] as string).slice(0, 120) : "");
    return { on: o.on !== false, count: o.count === true, rate, appRate, names: { es: nm("es"), en: nm("en") } };
  } catch { return DEFAULT_VOICE; }
}
export const loadVoice = (s: KeyValueStore): VoiceSettings => parseVoice(s.getItem(KEY));
export function saveVoice(s: KeyValueStore, v: VoiceSettings): void { try { s.setItem(KEY, JSON.stringify(v)); } catch { /* sin espacio: se ignora */ } }
