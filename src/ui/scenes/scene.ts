import type { Lang } from "../../data/i18n";
import type { View } from "../../domain/session";

/** Entorno que algunas escenas necesitan (la mayoría lo ignora). */
export interface SceneEnv { lang: Lang; showTime: boolean }
/** Una escena dibuja el estado de la respiración en un SVG. No conoce el reloj ni los textos. */
export interface Scene { draw(view: View, started: boolean, env: SceneEnv): void }
export type SceneFactory = (root: SVGSVGElement) => Scene;
