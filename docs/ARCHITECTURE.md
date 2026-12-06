# Arquitectura

## Capas y regla de dependencia
```
app  ──►  ui  ──►  domain  ◄──  infra
 │         │          ▲           │
 └─────────┴──► data ─┴───────────┘
```
| Capa | Contiene | Puede importar |
|---|---|---|
| `domain/` | Reglas puras: planificador, ciclos y niveles de respiración. Sin DOM, sin tiempo real, sin almacenamiento | solo `domain/` |
| `data/` | Catálogo de actividades, textos ES/EN (JSON/TS) | `domain/types` |
| `infra/` | Almacenamiento (con validación), audio, voz, reloj | `domain/` |
| `ui/` | Componentes y escenas (imágenes y SVG), accesibilidad | `domain/`, `data/`, `infra/` |
| `app/` | Arranque, estado, navegación entre días | todas |

La regla de `domain/` se hace cumplir con ESLint (`no-restricted-imports`).

## Cómo añadir una actividad
1. Añadir la entrada en `src/data/activities.ts` (id `dia:nombre`).
2. Añadir sus textos en ES y EN.
3. Crear su escena/guion en `ui/` siguiendo el contrato de actividad.
4. Test unitario de su lógica y una prueba E2E de que se abre.

## Estado de la migración (el prototipo sigue en `legacy/` solo como referencia)
1. ✅ Andamiaje, ADRs, CI, planificador y almacenamiento con tests.
2. ✅ Textos y catálogo: `TX`/`DT` del prototipo en `data/i18n/{es,en}.ts`.
   Añadir un idioma: copiar `es.ts`, traducir y registrarlo en `data/i18n/index.ts` (el test dirá qué falta).
3. ✅ Dominio de respiraciones: `domain/breathing.ts` (tiempos, `phaseAt`, `level`, `TIMED`) con tests.
4. UI: ✅ planificador visual (`ui/planner.ts`). Lunes–Viernes ✅ migrados. PWA/offline ✅ (ADR-0007) y cabeceras ✅ (`public/_headers`). Accesibilidad ✅ (`docs/ACCESSIBILITY.md`). Seguridad ✅ auditada (`SECURITY.md`). Créditos visibles en la app ✅. Pendiente: confirmar licencias (`docs/LICENSES.md`) y borrar `legacy/` cuando quieras.
5. Infra: ✅ audio y voz con manifiesto (grabaciones propias y Amazon Polly).
6. ✅ PWA: manifest, service worker, modo sin conexión.
7. Retirar `legacy/`.

## Contrato de una respiración
- **Dominio** (`domain/`): `TIMINGS` y `session.ts` son comunes. Si la escena tiene geometría propia, va en un módulo puro (ejemplo: `star.ts`) con tests.
- **Escena** (`ui/scenes/<nombre>.ts`): `(svg) => { draw(view, started) }`. No conoce reloj ni textos.
- **Registro**: añadir la escena en `ui/activities.ts` (`SCENES`). La pantalla (`breathing-screen.ts`), el reloj, los controles, los textos y el cambio de idioma sin perder la sesión son comunes.
- Migradas las 11 del lunes. Voz: `infra/audio` + clips en `public/audio/<lang>/breath/<id>.mp3`. **Poner tu voz** = grabar cada frase y guardarla con el mismo nombre de archivo (la lista de ids está en `BREATH_CLIPS` y en el documento de frases).

## Contrato de una lección guiada (Martes–Viernes)
Pantalla en `ui/lessons/<nombre>.ts` que usa `createShell` (volver, título, voz, nota) y se registra en `LESSONS` de `ui/activities.ts`. Reglas puras en `domain/` (`lesson.ts` para pasos con narración, `yogui.ts` para azar inyectable), datos en `data/lessons.ts`, textos en i18n. Dibujos propios en `ui/scene-svg.ts` interpretados con `DOMParser` (nunca `innerHTML`).

## Calidad
Unit (Vitest) para dominio; E2E (Playwright) para flujos; axe para accesibilidad (por añadir); CI: lint, tipos, tests, `npm audit`, E2E.

## Añadir una lección guiada (martes–viernes)
1. Añade la actividad en `src/data/activities.ts` (id `dia:nombre`, `variant` = nombre).
2. Define sus pasos y tiempos en `GUIDED` (`src/data/extra.ts`): `minSecs` por paso y qué se ve (cuerpo, emoji, tarro, postura, árbol).
3. Escribe los textos en `extra.<variant>` de `i18n/es.ts` y `en.ts` (`title`, `sub`, `note`, `steps`, opcional `names` y `sheet`).
4. Genera las voces `public/audio/<lang>/<variant>_NN.mp3` (una por paso). Los tests comprueban que coinciden pasos, tiempos, imágenes y audios.
