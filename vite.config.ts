import { createHash } from "node:crypto";
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import { cacheVersion, precacheList, serviceWorkerSource } from "./tools/precache";
import { isPremiumAudio } from "./tools/trial";

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
}

/** Genera `dist/sw.js` con la lista de todo lo que se guarda para usar la app sin conexión. */
function offline(): Plugin {
  let out = "dist";
  return {
    name: "respira-offline",
    apply: "build",
    configResolved(c) { out = c.build.outDir; },
    closeBundle() {
      const all = walk(out).map((p) => relative(out, p));
      const files = precacheList(all);
      const version = cacheVersion(files.map((f) => ({ path: f, hash: createHash("sha1").update(readFileSync(join(out, f))).digest("hex") })));
      writeFileSync(join(out, "sw.js"), serviceWorkerSource(version, files));
    },
  };
}

/** Edición de prueba: quita de la carpeta de salida las locuciones del pack completo (debe ir antes de `offline`). */
function trialPrune(): Plugin {
  let out = "dist";
  return {
    name: "respira-trial-prune",
    apply: "build",
    configResolved(c) { out = c.build.outDir; },
    closeBundle() { for (const p of walk(out)) if (isPremiumAudio(relative(out, p))) rmSync(p); },
  };
}

export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [...(mode === "trial" ? [trialPrune()] : []), offline()],
  build: { target: "es2022", sourcemap: true },
  test: { include: ["tests/unit/**/*.test.ts"], environment: "node" },
}));
