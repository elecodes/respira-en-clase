import { balloonState } from "../../domain/shapes";
import type { View } from "../../domain/session";
import { svg } from "../dom";
import type { Scene } from "./scene";

export function createBalloonScene(root: SVGSVGElement): Scene {
  const img = svg("image", { href: "img/balloon.webp", x: 60, y: 20, width: 96, height: 170, preserveAspectRatio: "xMidYMax meet" }, root);
  return {
    draw(v: View, started: boolean) {
      const s = balloonState(v.phase, started);
      img.setAttribute("width", s.w.toFixed(1)); img.setAttribute("height", s.h.toFixed(1));
      img.setAttribute("x", s.x.toFixed(1)); img.setAttribute("y", s.y.toFixed(1));
    },
  };
}
