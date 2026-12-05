import { RAINBOW_COLORS, rainbowState } from "../../domain/shapes";
import type { View } from "../../domain/session";
import { svg } from "../dom";
import type { Scene } from "./scene";

const arc = (r: number): string => `M${(100 - r).toFixed(1)} 150 A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(100 + r).toFixed(1)} 150`;

export function createRainbowScene(root: SVGSVGElement): Scene {
  const base = { fill: "none", "stroke-width": 8.5, "stroke-linecap": "round" } as const;
  for (let i = 0; i < 7; i++) svg("path", { d: arc(88 - 9.5 * i), ...base, stroke: "var(--line)", opacity: 0.7 }, root);
  const bands = RAINBOW_COLORS.map((c, i) => svg("path", { d: arc(88 - 9.5 * i), ...base, pathLength: 100, "stroke-dasharray": 100, "stroke-dashoffset": 100, stroke: c, opacity: 0 }, root));
  const ripples = [0, 1].map(() => svg("path", { d: arc(30), fill: "none", "stroke-width": 5, "stroke-linecap": "round", stroke: RAINBOW_COLORS[0], opacity: 0 }, root));
  const heart = svg("path", { d: "M0 10 C-20 -4 -16 -20 0 -9 C16 -20 20 -4 0 10 Z", fill: "#E8647C", transform: "translate(100 140)" }, root);
  return {
    draw(v: View, started: boolean) {
      const s = rainbowState(v.phase, started);
      bands.forEach((b, i) => { const p = s.bands[i]!; b.setAttribute("stroke-dashoffset", (100 - 100 * p).toFixed(1)); b.setAttribute("opacity", p > 0.001 ? "1" : "0"); });
      heart.setAttribute("fill", started ? s.color : "#E8647C");
      heart.setAttribute("opacity", s.heart.opacity.toFixed(2));
      heart.setAttribute("transform", `translate(100 140) scale(${s.heart.scale.toFixed(3)})`);
      ripples.forEach((rp, j) => { const r = s.ripples[j]!; rp.setAttribute("d", arc(r.r)); rp.setAttribute("stroke", s.color); rp.setAttribute("opacity", r.opacity.toFixed(2)); });
    },
  };
}
