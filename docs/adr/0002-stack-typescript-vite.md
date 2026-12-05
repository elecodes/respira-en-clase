# ADR-0002: TypeScript + Vite, sin framework
- Estado: aceptada
- Contexto: la autora domina TS/Node/Python; app pequeña con escenas SVG y audio; sin servidor.
- Decisión: TypeScript estricto, Vite, módulos ES, DOM directo (sin framework), Vitest y Playwright.
- Alternativas: React/Svelte (más estructura, más dependencias y superficie de ataque); Python en el servidor (no hace falta servidor).
- Consecuencias: pocas dependencias, build rápido. Si la UI crece mucho, se reevalúa (nuevo ADR).
