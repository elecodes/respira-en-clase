import { HAND_FINGERS, fingersState } from "../../domain/hand";
import type { View } from "../../domain/session";
import { svg } from "../dom";
import { addHand, addSparkStar } from "./hand-parts";
import type { Scene } from "./scene";

export function createFingersScene(root: SVGSVGElement): Scene {
  addHand(root);
  const lines = HAND_FINGERS.map((f) => svg("line", { x1: f.base[0], y1: f.base[1], x2: f.tip[0], y2: f.tip[1], stroke: f.color, "stroke-width": f.width, "stroke-linecap": "round", pathLength: 100, "stroke-dasharray": 100, "stroke-dashoffset": 100, opacity: 0 }, root));
  const stars = HAND_FINGERS.map((f) => addSparkStar(root, f.star, f.color));
  const dot = svg("circle", { cx: HAND_FINGERS[0]!.base[0], cy: HAND_FINGERS[0]!.base[1], r: 5.5, fill: "#fff", stroke: "var(--ink)", "stroke-width": 2.2, opacity: 0 }, root);
  return {
    draw(v: View, started: boolean) {
      const s = fingersState(v.phase, started);
      lines.forEach((l, i) => { const x = s.lines[i]!; l.setAttribute("stroke-dashoffset", (100 - 100 * x.progress).toFixed(1)); l.setAttribute("opacity", String(x.opacity * 0.7)); });
      stars.forEach((st, i) => st.set(s.stars[i]!, 0.8 + 0.5 * s.stars[i]!));
      dot.setAttribute("cx", s.dot[0].toFixed(1)); dot.setAttribute("cy", s.dot[1].toFixed(1)); dot.setAttribute("opacity", s.dotVisible ? "1" : "0");
    },
  };
}
