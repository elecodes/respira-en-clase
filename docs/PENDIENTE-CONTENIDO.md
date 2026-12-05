# Pendiente: contenido que tienes que aportar tú

Resumen de lo que falta para que la app deje de usar material provisional. Actualizado el 28/11/2026 (41 actividades: 11 respiraciones y 30 lecciones).

| Bloque | Qué falta | Quién | Cuándo |
|---|---|---|---|
| 1. Textos | Escribir tus textos finales de 8 actividades y revisar el resto | Tú | Antes de vender y antes de grabar la voz |
| 2. Dibujos | Pocos huecos opcionales (ver `IMAGENES-PENDIENTES.md`) | Tú con Stitch | Cuando quieras |
| 3. Tu voz | Grabar 245 frases por idioma (53 por idioma son las gratuitas) | Tú | Poco a poco, con los textos cerrados |
| 4. Licencias y revisiones | Confirmar licencias y probar en clase | Tú y yo | Antes de publicar |
| 5. Landing | Rellenar enlace de prueba, de compra y correo de contacto | Tú | Cuando haya hosting |

---

## 1. Textos

### 1a. Prioridad alta: 8 actividades cuyo texto es mío
Los redacté a partir de tus resúmenes; funcionan, pero son borrador y cada pantalla lo avisa en su nota. Como vas a vender la app, los textos finales deben ser tuyos (ver `LICENSES.md`).

| Actividad | Qué falta |
|---|---|
| ~~Botella de la Calma~~ | ✅ Hecha con tu texto y tu voz (29/11) |
| **El Tesoro** | Tu cuento original (el mío es una paráfrasis) |
| Saludo de la Mariposa, El Barco, Sopla el viento | Cómo se hace cada postura (la secuencia es tuya) |
| Yogui dice, Semáforo yoga | Las frases que dice el juego (las reglas son tuyas) |
| Tensa y Relaja | Tu versión en español (el documento solo la trae en inglés) |
| Jarrón de la Gratitud, Amigo de las preocupaciones | Textos del bote digital y sus mensajes (la ficha es tuya) |

### 1b. Prioridad media: actividades añadidas después, traducidas o redactadas por mí
Estrella de mar, Globo rojo, Ciclo de la mariposa, Mi nombre, Drum drum, Lluvia, Saludo a la Luna, El sabor de la Luna, Escucha atenta, Tu palma de la mano, Mindfulness para los sentidos, Momentos felices, Súper poderes, Pelota imaginaria, Lista de la compra de yoga, Juego de obstáculos y Yoga stop.

Las más dudosas, porque tu página no las trae: **Mindfulness para los sentidos**, **Momentos felices** y **Yoga stop**.

El detalle de cada una está en `docs/REVISION-TEXTOS.md`.

### Cómo cambiar un texto sin romper nada
1. Edita el texto en `src/data/i18n/es.ts` y `en.ts` (`extra.<actividad>`: `title`, `sub`, `note`, `steps`; borra la `note` de «borrador» al terminar). Mismo número de pasos en los dos idiomas.
2. Si cambias el número de pasos, ajusta los tiempos en `src/data/extra.ts` (`minSecs`) y las imágenes (`poses`). Los tests avisan si algo no cuadra.
3. Tras cambiar una frase hay que volver a generar o grabar su audio. Mientras tanto, el audio antiguo dirá la frase vieja.
4. `npm run voice-script` actualiza el guion de grabación; `npm test` comprueba que todo cuadra.

También puedes mandarme los textos en un mensaje o en `docs/guion-voz.csv`, y yo los paso a la app y regenero las voces.

---

## 2. Dibujos
Casi todo está hecho con tus dibujos. Lo que queda, opcional, está en `docs/IMAGENES-PENDIENTES.md` (por ejemplo, el niño que flota con el globo rojo). Los de «Mejoras opcionales» antiguos (Tesoro, Tensa, semáforo, miniaturas…) ya los resolviste en su mayoría; la tabla de `docs/IMAGES.md` dice qué imagen usa cada actividad.

Recuerda: sin Flaticon ni material de terceros (ver `LICENSES.md`).

---

## 3. Tu voz
Hoy la voz es sintética (Amazon Polly: Lucía en español y Emma en inglés, desde el 2/12/2026), salvo 11 frases en español que son tuyas. Hay **245 frases por idioma** (490 en total); **53 por idioma son de la edición gratuita** (106 en total).

- El guion está en `docs/GUION-VOZ.md` (y `docs/guion-voz.csv` para abrirlo en una hoja de cálculo): cada fila trae el nombre exacto del archivo, el texto y una nota. Se genera con `npm run voice-script`.
- Orden sugerido: 1) las 53 frases gratuitas de cada idioma (incluyen las respiraciones, que valen para todo el lunes); 2) el resto del pack.
- Archivos en `public/audio/es/…` y `public/audio/en/…`. Sustituir uno es cambiar la voz de esa frase; la app no necesita nada más. Si falta alguno, usa el actual.
- **Espera a tener los textos cerrados** (bloque 1) para no grabar dos veces.
- Grabar en inglés es opcional: puedes dejar la voz de Emma en inglés y poner la tuya solo en español, o al revés.

---

## 4. Licencias y revisiones antes de publicar
- **Imágenes de Stitch:** confirma los términos de uso comercial de Stitch para tus dibujos generados.
- **Imágenes de Canva con IA** (si queda alguna): confirma los términos de tu plan.
- **Voces de Amazon Polly:** lee las condiciones del servicio para audio dentro de una app de pago; tu propia voz lo evita.
- **Voces del mantra** («La paz / empieza / con / migo»): revisa cómo suenan.
- **Tiempos** de cada actividad: son propuestas mías. Pruébalos con niños.
- **Prueba real en clase y en un móvil,** y con lector de pantalla (ver `ACCESSIBILITY.md`). Hasta ahora solo he probado en navegadores de ordenador.

## 5. Landing
En `landing/index.html` faltan `TRIAL_URL`, `BUY_URL` y `CONTACT_EMAIL`.

## Para grabar: última ronda de «Yogui dice» (4 frases, gratuitas)
`yogui_cierre_01..04` en `docs/GUION-VOZ.md`. Voz más suave y despacio; el paso 4 es largo y se lee tranquilo. Ahora suena la voz de ordenador. La imagen del bolsillo ya está.

## Voz en español (idea a investigar, apuntado 3 dic)
- Las frases largas en español suenan demasiado artificiales (entonación). Objetivo: mejorarlo **sin coste** (solo free tier / opciones gratuitas). No generar nada nuevo con Polly hasta decidirlo; antes de cualquier generación, estimar caracteres y coste.
- Pistas para investigar: dividir las frases largas en trozos más cortos con pausas SSML, probar el estilo/velocidad de Lucía, comparar con otras voces gratuitas, y más grabaciones propias de las frases más importantes.

## Audio pendiente de regenerar: «Tensa y relaja» (es), cambio de «Dite»
- Se cambió «Dite…» por «Repite…» en el texto (es.ts) de tensa_02 a tensa_06, pero **los audios actuales todavía dicen «Dite»**. En la app, quien use la voz oirá la palabra antigua hasta regenerarlos.
- `docs/guion-voz-pendientes.csv` tiene solo esas 5 frases (870 caracteres ≈ 0,014 $ con Polly neuronal). Se lanzan cuando decidamos subir más frases, todas juntas: `python3 polly.py --rate-es 85` con ese CSV. Hasta entonces, no se genera nada.
- Alternativa gratuita: grabarlas con tu propia voz.

## Revisar textos de las demás tarjetas (4 dic)
- Hecho: tarjeta del mantra y nota de voz (frases cortas, notas del documento en desplegable).
- Pendiente: repasar el resto de tarjetas (descripciones y «notas del documento» largas de estrella, cuadrado, flor, globo, león, arcoíris, dedos, alas, contar, campana) con el mismo criterio: una idea por línea, sin párrafos largos.
- «Sobre mí» y «Sobre la app» ya están con tu texto nuevo (ES y traducción EN) en la landing.

## Entonación de las frases largas en español (4 dic, solo capa gratuita)
Herramienta lista en `tools/polly.py` (sin generar nada todavía):
- `python tools/polly.py --compare "tensa_02*" --dry-run` → cuenta caracteres de la prueba (621 para esa frase ×3 variantes: A actual 90 %, B velocidad normal, C pausas naturales).
- Sin `--dry-run` genera las 3 variantes en `polly-out/compare/` para elegir de oído.
- Si C gana: `python tools/polly.py --natural --only "tensa_*"` (y el resto).
Polly neuronal admite `<break>` y `<prosody rate/volume>`; no admite `<emphasis>`. Capa gratuita neuronal: 1 M caracteres/mes solo los primeros 12 meses de la cuenta; el guion completo son ~39 k.

**PENDIENTE (Ele, desde el 5 dic): probar la voz de Polly en español.** Ejecutar `python tools/polly.py --compare "tensa_02*"` en su ordenador, escuchar A/B/C en `polly-out/compare/es/` y decidir. Antes, mirar en AWS (Billing → Free Tier) cuánto queda de capa gratuita. No se genera nada hasta que lo decida.
