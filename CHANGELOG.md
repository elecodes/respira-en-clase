# Changelog
Formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/); versionado semántico.

## Sin publicar (6 dic, rama mejora-ui)
- La nube: ilustraciones nuevas y paisaje que se construye a medida que el niño imagina (habitación → césped → cielo con nubes → paisaje con arcoíris → habitación; al final, sentado).
- De semilla a árbol: fondo, semilla, brote, arbolito, árbol y regadera nuevos, a juego con La nube.
- Voz suave opcional en La nube y De semilla a árbol (Web Audio, sin coste).
- La niña y el niño 2 aparecen en De semilla a árbol y en Yogui dice (árbol, niño, perro, gato, estrella y guerrero), también en la cuadrícula.
- README actualizado.

## Sin publicar (5 dic)
- Las «notas para revisar» solo se ven en desarrollo (`npm run dev`) o con `VITE_REVIEW_NOTES=1`; en las compilaciones publicadas no aparecen. En desarrollo van en un desplegable.
- La explicación de la voz pasa a un desplegable «¿Cómo funciona la voz?».
- Descripciones más cortas en Arco iris, Dedos, Alas, Contando y Campana.
- Botón opcional «Cuéntanos qué tal» (`VITE_FEEDBACK_URL`).
- Guía para la primera semana de prueba: `docs/PRIMERA-SEMANA-PRUEBA.md`.

## Añadido
- Mi casa del árbol (martes): relajación guiada con el texto original del documento, ES y EN, con voz y dibujos. Ya son 24 actividades (19 en el pack).

## Cambiado
- El Tesoro y Tensa y Relaja usan ahora el texto original del documento (Tesoro en ES y EN; Tensa traducida del inglés). Voces regeneradas.

## Cambiado
- Pantalla de inicio rediseñada: logotipo, tarjeta de «hoy» con botón Empezar, días en tarjetas de colores con dibujos grandes y la edición de la semana plegada en «Cambiar mi semana».

## Corregido
- Los dibujos de posturas (Mariposa, Barco) solo se veían un instante: la clase de animación `.pop` chocaba con otra regla con opacidad 0. Renombrada a `.posein` y con test.

## [Sin publicar]
### Cambiado
- La velocidad de la voz ahora también funciona con la voz de la app (archivos de audio): control propio de 0,7× a 1,3× (`appRate`), con el valor visible; la velocidad de las voces del dispositivo sigue aparte.
- «Yogui dice» con trampa: botón visible que se ve activado, tarjeta distinta (borde discontinuo y «¡no te muevas!») y nunca más de 3 órdenes seguidas con «Yogui dice».
- Planificador rehecho: vista de toda la semana a la vez con dibujos que se tocan para abrir, y una biblioteca de actividades (tocar para añadir/quitar, con selector de día de destino) en lugar de un desplegable por día.

- Panel de la semana más claro: un día por fila con sus actividades como fichas (dibujo, nombre, «Hecha», ✕), una ficha «+ Añadir» por día que lleva a la biblioteca con ese día elegido, y dibujos propios para la piedra, el cuadrado y el 60 (`ui/thumbs.ts`); el dibujo del Amigo de las preocupaciones ya corresponde.

- Créditos y licencias visibles en la app (la atribución CC BY 3.0 de la voz «sharvard» no se mostraba tras la migración); `docs/LICENSES.md` convertido en tabla de estado; eliminado el aviso de «actividad en el prototipo» y los enlaces a `prototipo.html`, que ya no hacían falta.

### Añadido
- Edición de prueba (`npm run build:trial` → `dist-trial/`, `.env.trial`): 5 actividades gratis (una por día), 18 con candado y pantalla de desbloqueo, aviso de versión de prueba, locuciones del pack sin publicar. Derechos en `domain/entitlements.ts`; `VITE_BUY_URL` opcional (https). Tests unitarios y e2e con un segundo servidor para la prueba.
- `npm run voice-script`: genera `docs/GUION-VOZ.md` y `docs/guion-voz.csv` con las 212 frases (106 por idioma) para grabar tu voz.
- Documentos nuevos: `docs/HOJA-DE-RUTA.md` (publicación, cobro, escalado) y `docs/PENDIENTE-CONTENIDO.md` (textos, dibujos, voz).
- Mariposa: preparados los dibujos de Plancha, Perro hacia arriba y Salto (`docs/IMAGES.md`): al añadir el archivo se usa solo; mientras tanto, emoji de relleno.
- Ocho actividades nuevas, con voz ES/EN (Piper): Martes «Tensa y Relaja» y «El Tesoro»; Miércoles «Botella de la Calma» (ficha + botella con purpurina) y «Jarrón de la Gratitud» (bote digital, mensajes solo en el dispositivo y validados); Jueves «Saludo de la Mariposa» y «El Barco»; Viernes «Semáforo yoga» y «Sopla el viento». Pantalla guiada genérica (`ui/lessons/guided.ts` + `data/extra.ts`) reutilizable para nuevas lecciones.
- `LICENSE` (todos los derechos reservados) y licencias confirmadas en `docs/LICENSES.md`.
- Auditoría de seguridad: tests de coherencia de la CSP y de bloqueo de scripts inyectados, `localStorage` manipulado, Dependabot, informe en `SECURITY.md` (0 vulnerabilidades, sin hallazgos críticos).
- Andamiaje TypeScript + Vite + Vitest + Playwright + ESLint + CI.
- ADR 0001–0006, ARCHITECTURE, SECURITY, README.
- Dominio del planificador semanal y validación de almacenamiento, con 11 tests.
- Textos ES/EN extraídos del prototipo a `src/data/i18n/` (un archivo por idioma, tipado: el compilador exige las mismas claves) y test de paridad (claves, vacíos, marcadores).
- Dominio de respiraciones (`domain/breathing.ts`): tiempos, fases, niveles, mantra y dedos, con 12 tests.
- Pantalla del planificador (`ui/planner.ts`) con i18n, accesibilidad (etiquetas, `aria-live`, foco) y 5 pruebas E2E, incluida la de un plan manipulado en localStorage.
- Respiración de la estrella migrada de punta a punta: `domain/session.ts` (sesión inmutable), `domain/star.ts` (geometría), `infra/clock.ts`, `ui/scenes/star.ts`, `ui/breathing-screen.ts`; 12 tests unitarios y 5 E2E. Abre desde el planificador o con `#mon:star`.
- Migradas cuadrado, flor, globo y arco iris: `domain/shapes.ts` (geometría pura), `domain/rounds.ts` (contador de vueltas), 4 escenas en `ui/scenes/`; 13 tests unitarios y 6 E2E nuevos.
- Migradas león, dedos y alas: `domain/hand.ts` (mano compartida con el futuro mantra), estado del león y de las alas en `domain/shapes.ts`, 3 escenas; 14 tests unitarios y 4 E2E nuevos.
- Migradas contando, campana y mantra: las 11 respiraciones del lunes ya están en la estructura nueva.
- Voz: `infra/audio.ts` (clips mp3 por id, voz del dispositivo como respaldo, campana sintetizada), `infra/voice-settings.ts` (ajustes validados, mismo formato que el prototipo), `domain/speech.ts` (cuándo hablar, puro) y panel de voz. Los 20 clips por idioma salen del prototipo a `public/audio/{es,en}/breath/<id>.mp3`: para poner tu voz basta reemplazar esos archivos con el mismo nombre.
- `ui/cue-text.ts`: textos de pantalla de cada respiración, con tests.
- Migradas las lecciones de Martes–Viernes: La nube, Amigo de las preocupaciones, De semilla a árbol y Yogui dice. Lógica pura en `domain/lesson.ts` y `domain/yogui.ts`, datos en `data/lessons.ts`, textos en i18n (`lessons`), narración con `audio.narrate` (voz apagada: la lección avanza igual), 5 pantallas-lección en `ui/lessons/`; 14 tests unitarios y 5 E2E.
- Corregido (fallo del prototipo): en el modo «Mandan los niños» los botones decían «la montaña», «la estrella»… por una expresión regular mal ordenada; ahora «montaña», «estrella».
- Todas las actividades de la semana están en la estructura nueva. `public/prototipo.html` queda solo como referencia.
- PWA: manifiesto, iconos (normal, maskable y Apple), service worker generado en el build con precaché de todo el contenido, funcionamiento sin conexión (ADR-0007), `public/_headers` con las cabeceras de seguridad y `docs/DEPLOY.md`. 3 tests unitarios y 3 E2E (instalable, sin conexión con imágenes y voz, sin interceptar otros sitios).
- Corregido al probar: con servidores que envían `Vary: Origin`, la caché no encontraba el JavaScript sin conexión; el service worker usa `ignoreVary`.
- Accesibilidad (WCAG 2.2 AA): 38 comprobaciones con axe (16 pantallas × tema claro/oscuro + modo niños + mantra en marcha), 4 pruebas de teclado y foco; `docs/ACCESSIBILITY.md`.
- Corregido: la barra de progreso del planificador no tenía nombre accesible; al marcar, añadir o quitar una actividad el foco del teclado se perdía (se repintaba toda la tarjeta); al abrir una actividad el foco no pasaba a la pantalla nueva.
- Prototipo anterior conservado en `legacy/`.

## [0.0.30] prototipo
- Planificador semanal; respiraciones del lunes; una lección de martes a viernes; ilustraciones con IA.
