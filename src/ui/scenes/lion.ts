import { lionState } from "../../domain/shapes";
import type { View } from "../../domain/session";
import { svg } from "../dom";
import type { Scene } from "./scene";

export function createLionScene(root: SVGSVGElement): Scene {
  const g = svg("g", { transform: "translate(100 104)" }, root);
  const waves = [0, 1, 2].map((j) => {
    const y = 62 + 13 * j, hw = 22 + 12 * j;
    return svg("path", { d: `M${-hw} ${y} Q0 ${y + 10} ${hw} ${y}`, fill: "none", stroke: "var(--ink)", "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }, g);
  });
  const lg = svg("g", {}, g);
  const calm = svg("image", { href: "img/lion.webp", x: -86, y: -76, width: 172, height: 152 }, lg);
  const roar = svg("image", { href: "img/lion_roar.webp", x: -86, y: -81, width: 172, height: 163, opacity: 0 }, lg);
  return {
    draw(v: View, started: boolean) {
      const s = lionState(v.phase, started);
      lg.setAttribute("transform", `rotate(${s.shake.toFixed(2)}) scale(${s.scale.toFixed(3)})`);
      roar.setAttribute("opacity", s.roar.toFixed(2)); calm.setAttribute("opacity", (1 - s.roar).toFixed(2));
      waves.forEach((w, j) => w.setAttribute("opacity", s.waves[j]!.toFixed(2)));
    },
  };
}
