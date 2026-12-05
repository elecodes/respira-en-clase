import type { BodyZone, GuidedConfig } from "../../data/extra";
import { el, kidImage, parseSvg, svg } from "../dom";

/** Lo que se ve en el recuadro de una lección guiada. `draw` se llama al cambiar de paso. */
export interface Visual { el: HTMLElement; draw(step: number): void }

const BODY_SVG = '<svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
  + '<g class="zone" data-z="arms" stroke-linecap="round" stroke-width="10" fill="none"><path d="M32 52 L15 100"/><path d="M68 52 L85 100"/><circle cx="14" cy="104" r="6" stroke-width="0"/><circle cx="86" cy="104" r="6" stroke-width="0"/></g>'
  + '<g class="zone" data-z="legs" stroke-linecap="round" stroke-width="12" fill="none"><path d="M43 92 L40 128"/><path d="M57 92 L60 128"/></g>'
  + '<g class="zone" data-z="feet"><ellipse cx="37" cy="138" rx="9" ry="6"/><ellipse cx="63" cy="138" rx="9" ry="6"/></g>'
  + '<g class="zone" data-z="belly"><ellipse cx="50" cy="70" rx="19" ry="24"/></g>'
  + '<g class="zone" data-z="face"><circle cx="50" cy="26" r="16"/></g>'
  + '<circle cx="44" cy="24" r="2" fill="#16302f"/><circle cx="56" cy="24" r="2" fill="#16302f"/><path d="M44 32 q6 5 12 0" fill="none" stroke="#16302f" stroke-width="2" stroke-linecap="round"/></svg>';

function bodyVisual(cfg: GuidedConfig): Visual {
  const box = el("div", { class: "scene body", role: "img" }), s = parseSvg(BODY_SVG);
  box.append(s);
  const zones = [...s.querySelectorAll<SVGGElement>(".zone")];
  return {
    el: box,
    draw(i) {
      const z: BodyZone | null | undefined = cfg.zones?.[i];
      for (const g of zones) g.classList.toggle("on", z === "all" || g.dataset.z === z);
    },
  };
}

function emojiVisual(cfg: GuidedConfig): Visual {
  const box = el("div", { class: "scene emoji", role: "img" }), big = el("span", { "aria-hidden": "true" });
  box.append(big);
  return { el: box, draw(i) { big.textContent = cfg.emoji?.[i] ?? ""; } };
}


/** Selva suave detrás de los dibujos: hojas grandes en las esquinas, lianas y luz. Solo formas, sin texto ni imágenes. */
const ALT_MS = 2500;

function poseVisual(cfg: GuidedConfig): Visual {
  const box = el("div", { class: `scene posebox${cfg.backdrop ? " has-backdrop" : ""}`, role: "img" });
  const mk = (): HTMLElement | null => cfg.backdrop === "jungle" ? el("img", { class: "jungle-frame", src: "img/selva-fondo.webp", alt: "", draggable: "false" }) : null;
  const back = mk();
  let timer: ReturnType<typeof setInterval> | null = null;
  const stop = (): void => { if (timer !== null) { clearInterval(timer); timer = null; } };
  return {
    el: box,
    draw(i) {
      stop();
      const name = cfg.poses?.[i], alt = cfg.alt?.[i];
      const fallback = (): void => { box.replaceChildren(...(back ? [back] : []), el("span", { class: "pose-emoji", "aria-hidden": "true" }, cfg.emoji?.[i] ?? cfg.fallbackEmoji ?? "🧘")); };
      if (!name) { fallback(); return; }
      const own = cfg.ownBackdrop?.includes(i) === true;
      const img = el("img", { class: `pose-img posein${name === "treehouse" || own ? " pose-art" : ""}`, src: `img/${name}.webp`, alt: "", width: "512", height: "512", draggable: "false" });
      img.addEventListener("error", fallback, { once: true });
      box.classList.toggle("has-backdrop", !!back && !own);
      box.replaceChildren(...(back && !own ? [back, img] : [img]));
      const top = cfg.top?.[i];
      if (top) { img.classList.add("has-top"); const t = el("img", { class: "pose-top posein", src: `img/${top}.webp`, alt: "", draggable: "false" }); t.addEventListener("error", () => t.remove(), { once: true }); box.append(t); }
      if (alt) {
        let showAlt = false;
        timer = setInterval(() => {
          if (!box.isConnected) { stop(); return; }
          showAlt = !showAlt;
          img.setAttribute("src", `img/${showAlt ? alt : name}.webp`);
        }, ALT_MS);
      }
    },
  };
}

function treeVisual(): Visual {
  const box = el("div", { class: "scene treebox", role: "img" }), s = svg("svg", { viewBox: "-4 -6 108 106", "aria-hidden": "true" });
  s.append(kidImage("tree")); box.append(s);
  return { el: box, draw(i) { s.classList.toggle("sway", i === 1 || i === 2 || i === 3); } };
}

export function createVisual(cfg: GuidedConfig): Visual {
  switch (cfg.visual) {
    case "body": return bodyVisual(cfg);
    case "emoji": return emojiVisual(cfg);
    case "pose": return poseVisual(cfg);
    case "tree": return treeVisual();
  }
}
