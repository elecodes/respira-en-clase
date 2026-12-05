/** Estructura y tiempos de las lecciones añadidas de martes a viernes. Los textos están en i18n (`extra`). */
export type VisualKind = "body" | "emoji" | "pose" | "tree";

export interface GuidedConfig {
  /** Duración mínima de cada paso (s), contada desde que empieza la narración. */
  readonly minSecs: readonly number[];
  readonly visual: VisualKind;
  /** emoji: uno por paso. pose: dibujo (`img/<nombre>.webp`) por paso, o null si aún no hay. body: zona resaltada por paso. */
  readonly emoji?: readonly string[];
  readonly poses?: readonly (string | null)[];
  /** Imagen que se muestra en la parte de arriba, sobre la principal (por ejemplo la estrella de mar). */
  readonly top?: readonly (string | null)[];
  readonly alt?: readonly (string | null)[];
  readonly zones?: readonly (BodyZone | null)[];
  readonly fallbackEmoji?: string;
  /** Fondo dibujado detrás de los dibujos (por ahora solo la selva de «El tesoro»). */
  readonly backdrop?: "jungle";
  /** Pasos (índice) cuyo dibujo ya trae su propio fondo y no lleva el de código. */
  readonly ownBackdrop?: readonly number[];
}
export type BodyZone = "feet" | "legs" | "belly" | "arms" | "face" | "all";

export const GUIDED: Readonly<Record<string, GuidedConfig>> = {
  tensa: {
    minSecs: [10, 18, 16, 16, 18, 18, 14, 12], visual: "pose", fallbackEmoji: "😌",
    poses: ["rest", "restgirl", "restboy2", "restgirl", "rest", "restboy2", "rest", "restgirl"],
    /** En el paso de los puños el niño alterna entre apretar (tense_boy) y soltar. */
    alt: [null, null, null, null, "tense_boy", null, null, null],
  },
  tesoro: { minSecs: [5, 5, 8, 6, 8, 7, 8, 8], visual: "pose", backdrop: "jungle", ownBackdrop: [2, 4, 6], fallbackEmoji: "🐸", poses: ["tesoro1", "tesoro2", "tesoro3", "tesoro4", "tesoro5", "tesoro6", "tesoro7", "tesoro8"] },
  estrella: { minSecs: [8, 12, 6, 18, 10, 40], visual: "pose", fallbackEmoji: "⭐", poses: ["restgirl", "restboy2", "starfish_group", "restgirl", "starfish_boy", "starfish_boy2"], alt: [null, null, null, null, "starfish_boy2", "starfish_boy"], top: [null, "starfish", "starfish", null, null, "starfish"] },
  globo: {
    minSecs: [12, 8, 8, 12, 12, 8, 12, 10, 12, 8, 14, 12], visual: "pose", fallbackEmoji: "🎈",
    poses: ["restgirl", "restboy2", "redwave", "redhold", "redfly", "redmeadow", "redmeadow", "redmeadow2", "redhold", "redfly", "redwave", "girl"],
  },
  ciclo: {
    minSecs: [12, 6, 12, 12, 14, 10, 12, 12, 16], visual: "pose", fallbackEmoji: "🦋",
    poses: ["butterflyp", "child", "caterpillar", "cocoon", "butterflyp", "cosmicegg", "caterpillar", "legsup", "butterfly_openarms"],
    /** Paso 5: alas que suben y bajan. Paso 9 (pies despegados del suelo): dibujo propio, sin alternar. */
    alt: [null, null, null, null, "butterfly_openarms", null, "updog", null, null],
  },
  nombre: {
    minSecs: [20, 30, 20, 30, 25], visual: "pose", fallbackEmoji: "🙋",
    poses: ["namecircle", "namecircle", "namecircle", "nametree", "nametree"], alt: [null, null, null, "namecircle", "namecircle"],
  },
  drum: {
    minSecs: [6, 10, 12, 12], visual: "pose", fallbackEmoji: "🥁",
    poses: ["drumboy", "drumboy", "drumgirl", "drumboy"], alt: [null, "drumgirl", "drumboy", "drumgirl"],
  },
  lluvia: {
    minSecs: [8, 10, 10, 10, 10, 10, 18, 14, 10, 10, 14], visual: "pose", fallbackEmoji: "🌧️",
    poses: ["rainkids", "rainsnap", "rainthigh", "rainwind", "rainstomp", "rainclap", "rainwind", "rainend", "dropslove", "dropspeace", "dropschoc"],
    /** En el paso de la tormenta alterna el viento con los truenos. */
    alt: [null, null, null, null, null, null, "rainstomp", null, null, null, null],
  },
  saludoluna: {
    minSecs: [10, 10, 12, 10, 10, 12, 12, 10, 10, 10, 12, 12, 10, 10, 12, 16], visual: "pose", fallbackEmoji: "🌙",
    /** La segunda mitad repite la primera hacia el otro lado (imágenes `_m` en espejo). */
    poses: ["mountain", "mountain", "sidebend", "goddess", "star", "triangle", "sideangle", "lunge", "malasana", "lunge_m", "sideangle_m", "triangle_m", "star", "goddess", "sidebend", "mountain"],
    /** Inclinación lateral: alterna un lado y el otro. */
    alt: [null, null, "sidebend_m", null, null, null, null, null, null, null, null, null, null, null, "sidebend_m", null],
  },
  sabor: {
    minSecs: [14, 12, 22, 16, 18, 12, 24, 40, 22], visual: "pose", fallbackEmoji: "🌙",
    poses: ["mountain", "child", "elephant", "armsup", "cat", "lionroar", "monkeymouse", "restgirl", "namecircle"],
    alt: [null, null, null, null, "updog", null, "mountain", "restboy2", null],
  },
  escucha: {
    minSecs: [10, 20, 20, 20, 25, 30, 30], visual: "pose", fallbackEmoji: "👂",
    poses: ["girl", "boy2", "girl", "boy2", "girl", "namecircle", null],
  },
  palma: {
    minSecs: [12, 20, 20, 40, 10, 50], visual: "pose", fallbackEmoji: "✋",
    poses: ["hand_open", "hand_open", "hand_open", "hand_open", "hand_open", "hand_open"],
  },
  sentidos: {
    minSecs: [10, 25, 25, 25, 25, 30], visual: "emoji", emoji: ["🌟", "👀", "✋", "👂", "👃", "💬"],
  },
  felices: {
    minSecs: [10, 25, 60, 40], visual: "pose", fallbackEmoji: "😊",
    poses: ["girl", "boy2", "dancer", "namecircle"],
  },
  poderes: {
    minSecs: [10, 30, 25, 20, 25, 25, 40], visual: "pose", fallbackEmoji: "🦸",
    emoji: ["🦸", "🍿", "🎪", "🤹", "🦭", "🔥", "🐘"],
    poses: [null, "popcorn", "tightrope", "clowntree", "updog", "firebreath", "elephantdown"],
    /** Elefante: brazos colgando y después arriba con las manos entrelazadas. */
    alt: [null, null, null, null, null, null, "elephantup2"],
  },
  pelota: {
    minSecs: [10, 20, 20, 20, 20, 20, 25], visual: "pose", fallbackEmoji: "⚽",
    emoji: ["⚽", "🤚", "🙌", "🦶", "💪", "🕺", "🐢"],
    poses: ["namecircle", null, null, null, null, null, null],
  },
  compra: { minSecs: [10, 15, 15, 25, 15, 15], visual: "emoji", emoji: ["🛒", "🍌", "🐶", "🧘", "💪", "🏁"] },
  obstaculos: {
    minSecs: [10, 30, 35, 30, 35, 15], visual: "pose", fallbackEmoji: "🎪",
    emoji: ["🎪", "🤡", "💥", "🎈", "🎈", "☁️"],
    poses: [null, "warrior3", "cannon", "balloonblow", "balloonblow", "balloonred"],
  },
  stop: {
    minSecs: [10, 15, 12, 20, 12, 25, 20], visual: "pose", fallbackEmoji: "🧊",
    poses: [null, "jump", "mountain", "mountain", "treeopen", "tree", "star"],
    alt: [null, "dancer", null, null, null, "warrior", "warrior"],
  },
  casa: {
    minSecs: [10, 7, 12, 14, 16, 9, 12, 10, 12, 14, 12], visual: "pose", fallbackEmoji: "🌳",
    poses: ["bigtree", "bigtree", "bigtree", "bigtree", "treehouse", "treehouse", "treehouse", "treehouse", "treehouse", "bigtree", "treehouse"],
  },
  /** Tiempos = el ritmo de la grabación de Ele (29/11/2026). */
  botella: {
    minSecs: [10, 11, 6, 6, 8, 13, 10, 10], visual: "pose", fallbackEmoji: "✨",
    poses: ["jar_pour", "jar_closing", "jar_shake", "jar_swirl", "jar_scatter", "jar_fall", "jar_calm", "jar_watch"],
  },
  mariposa: {
    minSecs: [12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12], visual: "pose", fallbackEmoji: "🦋",
    poses: ["armsup_wings", "armsdown", "ragdoll", "jump", "plank", "updog", "dog", "jump", "ragdoll", "armsup_wings", "namaste"],
  },
  barco: {
    minSecs: [8, 25, 25, 25, 25, 10], visual: "pose", fallbackEmoji: "⛵", poses: ["boat", "boat", "boatfast", "boatsmall", "boatcat", "boatsmall"],
    /** En la introducción alterna dos barcos para dar idea de que hay varios. */
    alt: ["boatcat", null, null, null, null, null],
  },
  viento: {
    minSecs: [8, 12, 30, 30, 30, 30, 6], visual: "pose", fallbackEmoji: "🌳",
    poses: ["treepalms", "treeopen", "treeopen", "treeopen", "treecircle", "treecircle", "armsdown"],
    /** Segunda postura que se alterna cada pocos segundos dentro del paso (el viento mueve las ramas). */
    alt: [null, "treepalms", "treepalms", "treepalms", null, null, null],
  },
};
/** Dibujos que aún no existen: si falta el archivo `public/img/<nombre>.webp` se muestra el emoji de relleno. Al añadirlo, quítalo de aquí. */
export const PENDING_IMAGES: readonly string[] = [];
export const GUIDED_IDS = Object.keys(GUIDED);

/** Semáforo yoga: duración mínima de la voz y posturas de la luz roja (clave en i18n `extra.semaforo.poses`). */
export const SEMAFORO_POSES = 5;
