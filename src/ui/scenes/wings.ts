import { wingsState } from "../../domain/shapes";
import type { View } from "../../domain/session";
import { svg } from "../dom";
import type { Scene } from "./scene";

export function createWingsScene(root: SVGSVGElement): Scene {
  const wings = svg("image", { href: "img/wings.webp", x: -98, y: -77, width: 196, height: 153, opacity: 0 }, root);
  const poses = ["mountain", "star", "mountainUp"].map((n) => svg("image", { href: `img/${n}.webp`, x: 0, y: 16, width: 200, height: 176, preserveAspectRatio: "xMidYMax meet", opacity: 0 }, root));
  return {
    draw(v: View, started: boolean) {
      const s = wingsState(v.phase, started);
      poses.forEach((p, i) => p.setAttribute("opacity", s.poses[i]!.toFixed(2)));
      wings.setAttribute("transform", `translate(100 100) scale(${s.wingScaleX.toFixed(3)} ${s.wingScaleY.toFixed(3)})`);
      wings.setAttribute("opacity", s.wingOpacity.toFixed(2));
    },
  };
}
