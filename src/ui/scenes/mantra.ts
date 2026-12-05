import { MANTRA_FINGERS, MANTRA_REST, mantraState } from "../../domain/hand";
import { mantraFingerOrder } from "../../domain/breathing";
import type { View } from "../../domain/session";
import { svg } from "../dom";
import { addHand, addSparkStar } from "./hand-parts";
import type { Scene, SceneEnv } from "./scene";

export function createMantraScene(root: SVGSVGElement): Scene {
  addHand(root);
  /* Hilo de luz del pulgar a cada dedo: se dibuja al ir hacia él y queda tenue en los ya tocados. */
  const threads = MANTRA_FINGERS.map((a) => svg("path", { d: `M${a.from[0]} ${a.from[1]} Q${a.ctrl[0].toFixed(1)} ${a.ctrl[1].toFixed(1)} ${a.tip[0]} ${a.tip[1]}`, fill: "none", stroke: a.color, "stroke-width": 2.4, "stroke-linecap": "round", pathLength: 100, "stroke-dasharray": 100, "stroke-dashoffset": 100, opacity: 0 }, root));
  const thumb = addSparkStar(root, MANTRA_REST, "#E8647C", 6.4);
  const stars = MANTRA_FINGERS.map((a) => addSparkStar(root, a.tip, a.color));
  const dot = svg("circle", { cx: MANTRA_REST[0], cy: MANTRA_REST[1], r: 3.4, fill: "#fff", stroke: "#E8647C", "stroke-width": 1.8, opacity: 0 }, root);
  return {
    draw(v: View, started: boolean, env: SceneEnv) {
      const s = mantraState(v.phase, started, v.finished, mantraFingerOrder(env.lang));
      threads.forEach((t, i) => {
        const cur = s.finger === i + 1;
        t.setAttribute("stroke-dashoffset", cur ? (100 - 100 * s.reach).toFixed(1) : s.on[i]! > 0 ? "0" : "100");
        t.setAttribute("opacity", (cur ? 0.85 : s.on[i]! * 0.5).toFixed(2));
      });
      stars.forEach((st, i) => { const cur = s.finger === i + 1; st.set(started ? s.on[i]! : 0.25, cur ? 1 + 0.5 * s.reach : 0.8 + 0.3 * s.on[i]!); });
      thumb.set(s.finger ? 0.5 + 0.5 * s.reach : started ? 0.45 : 0.25, s.finger ? 1 + 0.3 * s.reach : 0.9);
      dot.setAttribute("cx", s.dot[0].toFixed(1)); dot.setAttribute("cy", s.dot[1].toFixed(1)); dot.setAttribute("opacity", s.finger ? "1" : "0");
    },
  };
}
