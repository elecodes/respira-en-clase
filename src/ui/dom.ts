/** Helpers DOM. Todo texto entra con textContent: nunca HTML dinámico (SECURITY.md, OWASP A03). */
type Attrs = Record<string, string | boolean | undefined>;

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Attrs = {}, ...children: (Node | string)[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue;
    if (k === "class") e.className = String(v);
    else if (v === true) e.setAttribute(k, "");
    else e.setAttribute(k, v);
  }
  for (const c of children) e.append(typeof c === "string" ? document.createTextNode(c) : c);
  return e;
}

const SVG_NS = "http://www.w3.org/2000/svg";
export function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}, parent?: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  parent?.append(e);
  return e;
}
export const pts = (a: readonly (readonly [number, number])[]): string => a.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");

/** Interpreta un SVG propio (constante del código, nunca datos del usuario) sin usar innerHTML. */
export function parseSvg(markup: string): SVGSVGElement {
  const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
  const root = doc.documentElement;
  if (root.nodeName !== "svg") throw new Error("SVG no válido");
  return document.importNode(root, true) as unknown as SVGSVGElement;
}

export const kidMarkup = (name: string): string => `<image class="kimg" href="img/${name}.webp" x="0" y="0" width="100" height="96" preserveAspectRatio="xMidYMax meet"/>`;
export function kidImage(name: string): SVGImageElement {
  return svg("image", { class: "kimg", href: `img/${name}.webp`, x: 0, y: 0, width: 100, height: 96, preserveAspectRatio: "xMidYMax meet" }) as SVGImageElement;
}
