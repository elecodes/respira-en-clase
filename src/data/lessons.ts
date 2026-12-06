/** Datos de las lecciones guiadas de Martes–Viernes. Los textos están en i18n; aquí, estructura y tiempos. */
export const NUBE_PAUSE_SECS: readonly number[] = [4, 5, 4, 4, 5, 6, 7, 6, 7, 8, 5, 2];
/** Cada paso de «De semilla a árbol» dura al menos esto (s) para dar tiempo a hacer la postura. */
export const SEMILLA_STEP_SECS = 22;

/** Escena de la nube: x, y, escala, opacidad de la nube, niño sobre la nube, preocupaciones, lugar favorito. */
export type NubeFrame = readonly [x: number, y: number, scale: number, cloud: 0 | 1, kidOn: 0 | 1, worries: 0 | 1, favorite: 0 | 1];
export const NUBE_FRAMES: readonly NubeFrame[] = [
  [150, 40, 0.6, 0, 0, 0, 0], [150, 40, 0.6, 0, 0, 0, 0], [150, 40, 0.6, 0, 0, 0, 0],
  [128, 70, 0.9, 1, 0, 0, 0], [100, 136, 1, 1, 1, 0, 0], [100, 114, 1.05, 1, 1, 1, 0],
  [100, 100, 1.1, 1, 1, 1, 1], [100, 136, 1, 1, 0, 1, 1], [215, 52, 0.9, 1, 0, 1, 1],
  [215, 52, 0.9, 0, 0, 0, 1], [215, 52, 0.9, 0, 0, 0, 1], [215, 52, 0.9, 0, 0, 0, 1],
];

/** Postura del niño en cada paso de la semilla. */
export const SEMILLA_POSES = ["childgirl", "ragdoll", "sprout", "treeboy2", "treeA", "treegirl", "treegirl", "child"] as const;
/** Posturas que cambian de lado mientras dura el paso (el árbol: primero una pierna y luego la otra). */
export const SEMILLA_SWAP: Readonly<Record<string, string>> = { treeboy2: "treeboy2_l" };
export const SEMILLA_SWAP_MS = 3500;
/** Etapa del árbol: viento (wind) y hojas que caen (fall) por paso; la fase de planta sale de `semillaStage`. */
export const SEMILLA_WIND: readonly boolean[] = [false, false, false, false, false, true, false, false];
export const SEMILLA_FALL: readonly boolean[] = [false, false, false, false, false, false, true, false];

export const YOGUI_POSES = ["mountain", "star", "tree", "child", "cat", "cow", "dog", "ragdoll", "warrior", "dancer", "boat", "bridge"] as const;
export type YoguiPose = (typeof YOGUI_POSES)[number];
/** Dibujos alternativos de una misma postura (otro niño, otra pierna): en cada turno sale uno al azar para que se vean los tres. */
export const YOGUI_VARIANTS: Partial<Record<YoguiPose, readonly string[]>> = {
  tree: ["tree", "treegirl", "treeboy2", "treeboy2_l"],
  child: ["child", "childgirl"],
  star: ["star", "stargirl"],
  warrior: ["warrior", "warriorboy2"],
  dog: ["dog", "doggirl"],
  cat: ["cat", "catboy2"],
};
export const YOGUI_COLORS: readonly string[] = ["#2D7DB3", "#E39B1E", "#59B36F", "#E8647C", "#8E6FD1", "#D5533B", "#3FA7D6", "#C9771A", "#4A5BC7", "#E8647C", "#1F7A74", "#8E6FD1"];
