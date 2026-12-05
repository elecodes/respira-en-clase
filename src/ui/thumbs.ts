import type { Activity } from "../domain/types";
import { el } from "./dom";

/** Dibujos pequeños de cada actividad: recortados en `img/th/` (se generan a partir de los dibujos de `img/` o de los iconos i_*). */
const IMAGES: Record<string, string> = {
  star: "star", flower: "flower", balloon: "balloon", lion: "lion", rainbow: "i_arcoiris", fingers: "hand", wings: "wings",
  bell: "i_campana", mantra: "namaste", "tue:nube": "i_nube", "tue:tensa": "rest", "thu:semilla": "seed", "thu:mariposa": "armsup",
  "thu:barco": "boat", "fri:yogui": "dancer", "fri:viento": "treeopen",
  square: "i_cuadrado", count: "i_contando", "wed:piedra": "i_piedra", "tue:tesoro": "i_tesoro", "tue:estrella": "starfish", "tue:globo": "balloonred", "tue:ciclo": "i_mariposa", "fri:nombre": "i_nombre", "fri:drum": "i_tambor", "thu:lluvia": "i_lluvia", "wed:escucha": "i_campana", "fri:poderes": "popcorn", "fri:stop": "mountain", "fri:obstaculos": "warrior3", "fri:pelota": "namecircle", "fri:compra": "bridge", "wed:felices": "dancer", "wed:palma": "hand_open", "wed:sentidos": "girl", "thu:saludoluna": "moon", "thu:sabor": "moon", "tue:casa": "treehouse", "wed:botella": "jar",
  "wed:gratitud": "i_jarron", "fri:semaforo": "i_semaforo",
};

export function thumb(a: Activity): HTMLElement {
  const key = a.kind === "breath" ? a.variant : a.id;
  return el("img", { class: "thumb", src: `img/th/${IMAGES[key] ?? "child"}.webp`, alt: "", width: "96", height: "96", loading: "lazy" });
}
