import { flowerState } from "../../domain/shapes";
import type { View } from "../../domain/session";
import { svg } from "../dom";
import type { Scene } from "./scene";

export function createFlowerScene(root: SVGSVGElement): Scene {
  const img = svg("image", { href: "img/flower.webp", x: -96, y: -95, width: 192, height: 190, transform: "translate(100 100) scale(0.3)" }, root);
  return {
    draw(v: View, started: boolean) {
      const s = flowerState(v.phase, started);
      img.setAttribute("transform", `translate(100 100) rotate(${s.rotate}) scale(${s.scale.toFixed(3)})`);
    },
  };
}
