# Primera semana de prueba: educadores y familias

Objetivo: que unas 5–10 personas usen una semana la edición de prueba (una actividad gratis por día, de lunes a viernes) y te cuenten qué tal. No es el lanzamiento: es para aprender qué funciona y qué no.

## Qué verán
| Día | Actividad |
|---|---|
| Lunes | Estrella (respiración) |
| Martes | La nube (relajación) |
| Miércoles | Amigo de las preocupaciones |
| Jueves | De semilla a árbol |
| Viernes | Yogui dice |

Las demás actividades aparecen bloqueadas con «disponible pronto». Las «notas para revisar» (de dónde sale cada texto) **no se ven** en la versión publicada; solo con `npm run dev`.

## Lista de pasos (los marcas tú)
1. **Formulario de comentarios** (Google Forms, gratis). Preguntas sugeridas abajo. Copia su enlace `https://…`.
2. **Poner el enlace:** en `.env.trial`, `VITE_FEEDBACK_URL=<enlace>`. Aparece el botón «Cuéntanos qué tal» al final de la app.
3. **Montar el sitio:** `npm run site`. Crea la carpeta `site/` con la landing en la raíz y la prueba en `site/app/`. Los botones «Probar el pack gratis» de la landing ya apuntan a `app/` (y la app se abre en el idioma de la landing).
4. **Publicar la carpeta `site/`** en un hosting gratuito con HTTPS: Netlify (arrastrar la carpeta) o Cloudflare Pages (subida directa). Te dan una URL; esa URL es la que compartes. Ver `docs/DEPLOY.md`.
5. **Probar tú en tu móvil** (iPhone y/o Android): abrir la URL, pulsar «Probar el pack gratis», oír la voz, «Añadir a pantalla de inicio», modo avión y reabrir.
6. **Opcional:** tu correo en `CONTACT_EMAIL` de `tools/build-landing.py`, y volver a ejecutar `npm run site`.
7. **Enviar** el mensaje de abajo a las primeras personas.

## Avisos honestos para quien la pruebe
- Las voces son sintéticas (Polly), salvo la Botella de la Calma, que es la voz de Ele.
- Es una versión de prueba: puede haber fallos y textos en revisión.
- No pide registro ni recoge datos personales: lo que marcas se guarda solo en tu dispositivo.
- Funciona sin conexión una vez abierta; en iPhone, el modo silencio apaga el sonido.

## Mensaje (español)
> Hola, ¿me ayudas con una prueba? Estoy terminando *Respira en clase*, una app de actividades de yoga y mindfulness de 5 minutos para niños y niñas (respiración, cuentos, juegos). Esta semana puedes probar una actividad al día, de lunes a viernes: [ENLACE]. No hace falta registrarse. Si puedes, al final cuéntame qué tal en el botón «Cuéntanos qué tal» (2 minutos). Y si algo no funciona o no se entiende, dímelo sin filtro: me ayuda mucho. ¡Gracias!

## Message (English)
> Hi, could you help me test something? I'm finishing *Respira en clase* (Breathe in class), an app of 5-minute yoga and mindfulness activities for children (breathing, stories, games). This week you can try one activity a day, Monday to Friday: [LINK]. No sign-up needed. If you can, tell me how it went with the «Tell us how it went» button at the end (2 minutes). If anything doesn't work or isn't clear, tell me straight: it helps a lot. Thank you!

## Preguntas para el formulario (cortas)
1. ¿Eres educador/a, familia u otro? (elegir)
2. ¿Dónde la usaste? (aula, casa, grupo de yoga, otro) y ¿con qué dispositivo? (iPhone, Android, ordenador, tableta)
3. ¿Qué actividades probaste? (marcar las 5)
4. ¿Cuál gustó más a los niños y niñas? ¿Y cuál menos?
5. ¿Se entendían bien las instrucciones? ¿Alguna frase confusa o muy larga?
6. La voz: ¿cómo la oíste? (clara / robótica / no se oía) ¿Algún día no sonó?
7. ¿Algo falló o fue difícil de usar? (texto libre)
8. ¿Qué te gustaría que hubiera? (texto libre)
9. ¿La usarías cada semana? ¿Pagarías por las demás actividades? (sí / quizá / no) y ¿cuánto te parecería razonable? (opcional)
10. ¿Puedo escribirte para preguntarte más? (correo, opcional)

## Después de la semana
Pásame las respuestas y las ordeno por tema: arreglos rápidos, cambios de contenido y dudas sobre el precio.
