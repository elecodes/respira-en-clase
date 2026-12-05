import { GUIDED_IDS } from "../src/data/extra";

/** Locuciones que solo usan las actividades del pack completo: en la edición de prueba no se publican. */
const PREMIUM = [...GUIDED_IDS, "semaforo"];
const RE = new RegExp(`^audio/(es|en)/(${PREMIUM.join("|")})_[^/]+\\.mp3$`);

export const isPremiumAudio = (relPath: string): boolean => RE.test(relPath.replaceAll("\\", "/"));
