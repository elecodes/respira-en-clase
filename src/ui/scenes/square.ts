import { SQUARE, squareState } from "../../domain/shapes";
import type { View } from "../../domain/session";
import { pts, svg } from "../dom";
import type { Scene } from "./scene";

export function createSquareScene(root: SVGSVGElement): Scene {
  svg("polygon", { points: pts(SQUARE), fill: "none", stroke: "var(--line)", "stroke-width": 4, "stroke-linejoin": "round" }, root);
  const lit = svg("polyline", { points: "", fill: "none", stroke: "var(--square)", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, root);
  const halo = svg("circle", { r: 15, fill: "var(--square)", "fill-opacity": 0.25 }, root);
  const dot = svg("circle", { r: 7, fill: "var(--square)" }, root);
  return {
    draw(v: View, started: boolean) {
      const st = squareState(v.phase, started);
      lit.setAttribute("points", pts(st.lit));
      for (const c of [dot, halo]) { c.setAttribute("cx", String(st.dot[0])); c.setAttribute("cy", String(st.dot[1])); }
    },
  };
}
