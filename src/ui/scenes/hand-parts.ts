import type { Pt } from "../../domain/star";
import { svg } from "../dom";

/** Mano abierta (pulgar a la izquierda) en el lienzo de 200×200. */
export function addHand(root: SVGSVGElement): void {
  svg("image", { href: "img/hand_open.webp", x: 18.8, y: 5, width: 162.4, height: 190, preserveAspectRatio: "xMidYMid meet" }, root);
}

const STAR = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 === 0 ? 1 : 0.42, a = -Math.PI / 2 + (i * Math.PI) / 5;
  return `${(Math.cos(a) * r).toFixed(3)},${(Math.sin(a) * r).toFixed(3)}`;
}).join(" ");

export interface SparkStar {
  /** Brillo 0..1 y escala relativa (1 = tamaño normal). */
  set(glow: number, scale?: number): void;
}

/** Estrellita con halo sobre la yema de un dedo; `glow` 0 la oculta, 1 la enciende del todo. */
export function addSparkStar(root: SVGSVGElement, at: Pt, color: string, size = 6.4): SparkStar {
  const g = svg("g", { transform: `translate(${at[0]} ${at[1]})` }, root);
  const halo = svg("circle", { r: size * 1.9, fill: color, opacity: 0 }, g);
  const star = svg("polygon", { points: STAR, fill: "#FFE48A", stroke: color, "stroke-width": 0.26, "stroke-linejoin": "round", opacity: 0 }, g);
  return {
    set(glow: number, scale = 1) {
      const k = size * scale;
      star.setAttribute("transform", `scale(${k.toFixed(2)})`);
      star.setAttribute("opacity", Math.min(1, 0.2 + glow * 0.8).toFixed(2));
      halo.setAttribute("r", (k * 1.9).toFixed(2));
      halo.setAttribute("opacity", (glow * 0.32).toFixed(2));
    },
  };
}
