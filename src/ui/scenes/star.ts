import { starState, STAR_VERTICES } from "../../domain/star";
import type { View } from "../../domain/session";
import { pts, svg } from "../dom";
import type { Scene } from "./scene";

export function createStarScene(root: SVGSVGElement): Scene {
  svg("polygon", { points: pts(STAR_VERTICES), fill: "none", stroke: "var(--line)", "stroke-width": 4, "stroke-linejoin": "round" }, root);
  const fill = svg("polygon", { points: pts(STAR_VERTICES), fill: "var(--star)", "fill-opacity": 0, stroke: "none" }, root);
  const lit = svg("polyline", { points: "", fill: "none", stroke: "var(--star)", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, root);
  const face = svg("image", { href: "img/starface.webp", x: 14, y: 24, width: 172, height: 162, opacity: 0 }, root);
  face.classList.add("fade");
  const halo = svg("circle", { r: 15, fill: "var(--star)", "fill-opacity": 0.25 }, root);
  const dot = svg("circle", { r: 7, fill: "var(--star)" }, root);
  return {
    draw(v: View, started: boolean) {
      const st = starState(v.phase, started);
      lit.setAttribute("points", pts(st.lit));
      for (const c of [dot, halo]) { c.setAttribute("cx", String(st.dot[0])); c.setAttribute("cy", String(st.dot[1])); }
      fill.setAttribute("fill-opacity", st.complete ? "0.15" : "0");
      face.setAttribute("opacity", st.complete ? "1" : "0");
    },
  };
}
