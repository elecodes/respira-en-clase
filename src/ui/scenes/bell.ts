import { bellState } from "../../domain/shapes";
import type { View } from "../../domain/session";
import { svg } from "../dom";
import type { Scene } from "./scene";

export function createBellScene(root: SVGSVGElement): Scene {
  const waves: SVGPathElement[] = [];
  for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) {
    const r = 50 + 20 * i, a = (32 * Math.PI) / 180;
    const x1 = 100 + sd * r * Math.cos(a), y1 = 110 - r * Math.sin(a), y2 = 110 + r * Math.sin(a);
    waves.push(svg("path", { d: `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 ${sd < 0 ? 0 : 1} ${x1.toFixed(1)} ${y2.toFixed(1)}`, fill: "none", stroke: "#F2A33A", "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, root));
  }
  const bowl = svg("g", {}, root);
  svg("image", { href: "img/bowl.webp", x: 36, y: 62, width: 128, height: 87 }, bowl);
  return {
    draw(v: View, started: boolean) {
      const s = bellState(v.t, started, v.finished);
      bowl.setAttribute("transform", `rotate(${s.rotate.toFixed(2)} 100 150)`); bowl.setAttribute("opacity", String(s.opacity));
      waves.forEach((w, j) => w.setAttribute("opacity", s.waves[j]!.toFixed(2)));
    },
  };
}
