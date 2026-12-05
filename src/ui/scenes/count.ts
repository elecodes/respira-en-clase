import { countState } from "../../domain/shapes";
import type { View } from "../../domain/session";
import { svg } from "../dom";
import type { Scene, SceneEnv } from "./scene";

export function createCountScene(root: SVGSVGElement): Scene {
  svg("circle", { cx: 100, cy: 100, r: 78, fill: "none", stroke: "var(--line)", "stroke-width": 10 }, root);
  const ring = svg("circle", { cx: 100, cy: 100, r: 78, fill: "none", stroke: "#3FA7D6", "stroke-width": 10, "stroke-linecap": "round", pathLength: 100, "stroke-dasharray": 100, "stroke-dashoffset": 0, transform: "rotate(-90 100 100)", opacity: 0 }, root);
  const glow = svg("circle", { cx: 100, cy: 100, r: 44, fill: "#3FA7D6", opacity: 0.25 }, root);
  const core = svg("circle", { cx: 100, cy: 100, r: 26, fill: "#3FA7D6", opacity: 0.55 }, root);
  const ok = svg("path", { d: "M80 102 L95 117 L122 85", fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }, root);
  return {
    draw(v: View, started: boolean, env: SceneEnv) {
      const s = countState(v.t, started, v.finished);
      glow.setAttribute("r", s.glowR.toFixed(1)); core.setAttribute("r", s.coreR.toFixed(1));
      core.setAttribute("opacity", String(s.coreOpacity)); ok.setAttribute("opacity", s.check ? "1" : "0");
      ring.setAttribute("stroke-dashoffset", (100 * (1 - s.ring)).toFixed(1)); ring.setAttribute("opacity", env.showTime ? "1" : "0");
    },
  };
}
