# Respira en clase

Respiraciones guiadas, relajación y mindfulness de 5 minutos para niños en el aula (ES/EN), basadas en el material «Yoga y Mindfulness mini in the Classroom». De lunes a viernes, una app instalable (PWA) que funciona sin conexión, sin cuentas y sin enviar datos a ningún servidor.

## Qué hay dentro
41 actividades en dos ediciones:

| Día | Tipo | Actividades |
|---|---|---|
| Lunes | Respiraciones (11) | estrella, cuadrado, flor, globo, león, arco iris, dedos, alas, contando, campana y mantra |
| Martes | Relajación (7) | la nube, tensa y relaja, el tesoro, estrella, globo, ciclo y mi casa del árbol |
| Miércoles | Calma y atención (7) | la piedra, escucha, palma, sentidos, felices, botella y gratitud |
| Jueves | Naturaleza y cuerpo (6) | lluvia, saludo a la luna, sabor, de semilla a árbol, mariposa y barco |
| Viernes | Movimiento y juego (10) | poderes, pelota, compra, obstáculos, stop, Yogui dice, semáforo, nombre, tambor y viento |

- **Edición completa** (`npm run build`): las 41 actividades.
- **Edición de prueba** (`npm run build:trial`): una actividad gratis por día (la estrella, la nube, la piedra, de semilla a árbol y Yogui dice) y el resto bloqueado con aviso de «disponible pronto».
- **Planificador semanal:** pantalla de inicio con la actividad de hoy, la semana entera y una biblioteca para cambiar actividades de día.
- **Voz:** archivos de audio propios (`public/audio/<es|en>/…`), con la voz del dispositivo como alternativa; velocidad ajustable. «La nube» y «De semilla a árbol» aplican un procesado suave (graves cálidos, eco corto, fundidos) en el propio navegador.
- **Accesibilidad:** navegación con teclado, `aria-live`, contraste comprobado con axe en modo claro y oscuro, respeta `prefers-reduced-motion`.
- **Modo claro/oscuro:** automático según el sistema (ver más abajo).

## Arranque rápido
Requiere Node 22+.
```bash
npm install
npm run dev          # desarrollo en http://localhost:5173
npm test             # tests unitarios (Vitest)
npm run test:e2e     # extremo a extremo + accesibilidad (Playwright)
npm run lint && npm run typecheck
npm run build        # edición completa en dist/
npm run build:trial  # edición de prueba en dist-trial/
npm run site         # landing + prueba en site/ (listo para subir)
npm run voice-script # guion para grabar tu voz (docs/GUION-VOZ.md)
```
Variables de la edición de prueba en `.env.trial`: `VITE_BUY_URL` (enlace de compra), `VITE_FEEDBACK_URL` (formulario «Cuéntanos qué tal») y `VITE_REVIEW_NOTES=1` (muestra las notas para revisar; en `npm run dev` ya se ven).

## Arquitectura en una frase
Aplicación estática (sin backend) en **TypeScript estricto + Vite**, organizada en **capas con regla de dependencia** (dominio puro en el centro) y con **las actividades definidas como datos**; se instala como PWA con service worker y precaché para funcionar sin conexión.

```
app  ──►  ui  ──►  domain  ◄──  infra
 │         │          ▲           │
 └─────────┴──► data ─┴───────────┘
```
- `src/domain/` reglas puras (planificador, tiempos de respiración, azar de Yogui…); sin DOM ni reloj; ESLint impide que importe nada de fuera.
- `src/data/` catálogo de actividades, pasos de las lecciones y textos ES/EN (`i18n/es.ts` manda; `en.ts` se tipa a partir de él).
- `src/infra/` audio (Web Audio), almacenamiento local validado, edición, PWA, reloj.
- `src/ui/` pantallas, escenas (imágenes y SVG), construcción del DOM sin `innerHTML` (lo prohíbe ESLint).
- `src/app/` arranque y navegación.

Detalles, contratos de actividad y cómo añadir una: `docs/ARCHITECTURE.md` y las decisiones en `docs/adr/`.

## Ver la app como se diseñó (modo claro)
La app no tiene interruptor propio: copia el modo del sistema o del navegador. Si la ves oscura es porque tu dispositivo está en modo oscuro. Para verla clara:
- **Windows:** Configuración → Personalización → Colores → «Elige tu modo» → Claro.
- **macOS:** Ajustes del Sistema → Apariencia → Claro.
- **iPhone/iPad/Android:** Ajustes → Pantalla (y brillo) → Claro.
- **Solo en Chrome, sin cambiar el sistema:** F12 → menú ⋮ → «More tools» → «Rendering» → «Emulate CSS media feature prefers-color-scheme» → `light`.

## Publicación y pruebas
- **Versión de prueba en línea:** https://respira.elecodes.online/app/ (landing: https://respira.elecodes.online/). Se publica sola al hacer `push` a `main`; detalles en `docs/DEPLOY.md`.
- La app es 100 % estática: se aloja en cualquier hosting con HTTPS (Cloudflare Pages, Netlify, GitHub Pages…). Ver `docs/DEPLOY.md`.
- Para la primera semana de prueba con docentes: `docs/PRIMERA-SEMANA-PRUEBA.md`.
- CI en GitHub Actions: lint, tipos, tests, `npm audit` y E2E en cada cambio.
- TypeScript se mantiene en 6.x (typescript-eslint aún no admite 7); Dependabot ignora el salto de versión mayor.

## Estructura del repositorio
```
src/            código (capas descritas arriba)
public/         imágenes (img/), audio (audio/), manifest, iconos, cabeceras (_headers)
tests/          unit/ (Vitest) y e2e/ (Playwright)
tools/          scripts: guion de voz, Polly, landing, sitio, precaché
landing/        página de presentación (se genera con tools/build-landing.py)
docs/           documentación y ADRs
legacy/         prototipo antiguo de un solo archivo, solo como referencia
```

## Documentación
- `docs/ARCHITECTURE.md` capas, reglas de dependencia, cómo añadir una actividad
- `docs/adr/` decisiones de arquitectura (ADR)
- `docs/HOJA-DE-RUTA.md` prueba gratuita, publicación, cobro y escalado
- `docs/PENDIENTE-CONTENIDO.md` textos, dibujos y voz que aporta la autora
- `docs/GUION-VOZ.md`, `docs/POLLY.md` guion y generación de voces
- `docs/IMAGES.md`, `docs/IMAGENES-PENDIENTES.md`, `docs/PROMPTS-TESORO-STITCH.md` imágenes y prompts
- `docs/ACCESSIBILITY.md` qué se comprueba y qué falta revisar a mano
- `docs/DEPLOY.md` cómo publicarla
- `docs/LICENSES.md` licencias y atribuciones (pendientes de verificar)
- `SECURITY.md` modelo de amenazas, OWASP, privacidad infantil
- `CHANGELOG.md` cambios por versión

## Licencia
Código sin licencia abierta (`UNLICENSED`): todos los derechos reservados. Los textos, dibujos y voces pertenecen a sus autores; ver `docs/LICENSES.md`.
