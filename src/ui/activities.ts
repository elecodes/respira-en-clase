import type { Messages, Lang } from "../data/i18n";
import type { Activity } from "../domain/types";
import type { Audio } from "../infra/audio";
import type { KeyValueStore } from "../infra/storage";
import { createBreathingScreen } from "./breathing-screen";
import { createAmigoScreen } from "./lessons/amigo";
import { ACTIVITIES } from "../data/activities";
import { FREE_IDS } from "../data/edition";
import { isUnlocked } from "../domain/entitlements";
import { EDITION } from "../infra/edition";
import { createLockedScreen } from "./locked";
import { GUIDED_IDS } from "../data/extra";
import { createGratitudScreen } from "./lessons/gratitud";
import { createGuidedScreen } from "./lessons/guided";
import { createSemaforoScreen } from "./lessons/semaforo";
import { createNubeScreen } from "./lessons/nube";
import { createSemillaScreen } from "./lessons/semilla";
import { createYoguiScreen } from "./lessons/yogui";
import { createBalloonScene } from "./scenes/balloon";
import { createBellScene } from "./scenes/bell";
import { createCountScene } from "./scenes/count";
import { createFingersScene } from "./scenes/fingers";
import { createFlowerScene } from "./scenes/flower";
import { createLionScene } from "./scenes/lion";
import { createMantraScene } from "./scenes/mantra";
import { createRainbowScene } from "./scenes/rainbow";
import { createSquareScene } from "./scenes/square";
import { createStarScene } from "./scenes/star";
import { createWingsScene } from "./scenes/wings";
import type { SceneFactory } from "./scenes/scene";
import type { BreathKind } from "../domain/breathing";

/** Contrato de una pantalla de actividad. */
export interface Screen {
  readonly el: HTMLElement;
  /** Cambio de idioma sin perder el estado de la sesión. */
  relabel(m: Messages, lang: Lang): void;
  /** Libera relojes y recursos. */
  destroy(): void;
}
export interface ScreenContext { m: Messages; lang: Lang; audio: Audio; store: KeyValueStore; onBack(): void }

/** Escenas ya migradas. Añadir una respiración = añadir su escena aquí (docs/ARCHITECTURE.md). */
const SCENES: Partial<Record<BreathKind, SceneFactory>> = {
  star: createStarScene, square: createSquareScene, flower: createFlowerScene, balloon: createBalloonScene, rainbow: createRainbowScene,
  lion: createLionScene, fingers: createFingersScene, wings: createWingsScene,
  count: createCountScene, bell: createBellScene, mantra: createMantraScene,
};

/** Lecciones guiadas de Martes–Viernes, por id de actividad. */
const LESSONS: Readonly<Record<string, (ctx: ScreenContext) => Screen>> = {
  "tue:nube": createNubeScreen, "wed:piedra": createAmigoScreen, "thu:semilla": createSemillaScreen, "fri:yogui": createYoguiScreen,
  "wed:gratitud": createGratitudScreen, "fri:semaforo": createSemaforoScreen,
  // Lecciones guiadas genéricas (data/extra.ts): tensa, tesoro, botella, mariposa, barco, viento.
  ...Object.fromEntries(ACTIVITIES.filter((a) => GUIDED_IDS.includes(a.variant)).map((a) => [a.id, (ctx: ScreenContext) => createGuidedScreen(a.variant, ctx)])),
};

export const isMigrated = (a: Activity): boolean => a.id in LESSONS || (a.kind === "breath" && a.variant in SCENES);

export function openActivity(a: Activity, ctx: ScreenContext): Screen | null {
  if (!isUnlocked(a.id, EDITION, FREE_IDS)) return createLockedScreen(a, ctx);
  const lesson = LESSONS[a.id];
  if (lesson) return lesson(ctx);
  if (a.kind !== "breath") return null;
  const scene = SCENES[a.variant as BreathKind];
  return scene ? createBreathingScreen(a.variant as BreathKind, scene, ctx) : null;
}
