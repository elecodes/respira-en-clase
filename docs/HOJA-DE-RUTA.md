# Hoja de ruta: de la prueba gratuita a un producto

Documento de planificación (23/11/2026). Recoge lo hablado sobre extensión, escalabilidad, publicación y cobro. Las decisiones marcadas con ❓ están abiertas. Complementa `ARCHITECTURE.md`, `DEPLOY.md`, `LICENSES.md`, `SECURITY.md` y `PENDIENTE-CONTENIDO.md`.

## 0. Dónde estamos
- App web instalable (PWA), sin conexión, accesible, en español e inglés, con 41 actividades de lunes a viernes.
- **Edición de prueba ya construida**: 5 actividades gratis (una por día: Estrella, La nube, Amigo de las preocupaciones, De semilla a árbol, Yogui dice) y 30 con candado.
- Sin cuentas, sin anuncios y sin recogida de datos: es una ventaja de venta y simplifica lo legal.
- Falta: textos finales, tres dibujos y tu voz (`PENDIENTE-CONTENIDO.md`), el sistema de cobro y la publicación.

## 1. La edición de prueba (hecho)
- **Compilar la prueba:** `npm run build:trial` → carpeta `dist-trial/` (lista para subir). La edición completa sigue siendo `npm run build` → `dist/`.
- **Qué cambia en la prueba:** las 30 actividades del pack se ven con candado; al tocarlas aparece una pantalla que explica qué incluye el pack completo. La semana por defecto trae las 5 gratuitas y hay un aviso de «versión de prueba». También bloquea los enlaces directos y los planes guardados con actividades del pack.
- **Enlace de compra:** edita `.env.trial` y pon `VITE_BUY_URL=https://…` (solo https). Mientras esté vacío, la app dice «El pack completo estará disponible pronto».
- **Qué actividades son gratis:** `FREE_IDS` en `src/data/edition.ts`. Los derechos se deciden en `src/domain/entitlements.ts` (`isUnlocked`), con un hueco `unlocked` para la futura licencia.
- **Protección real:** en la prueba **no se publican las locuciones del pack** (`tools/trial.ts`), así que su audio no se puede copiar. **Los textos sí viajan dentro del código** (están en la app). Para venderlo con más protección habría que cargar el pack aparte tras el desbloqueo (ver 4).
- **Tests:** `npm test` (unitarios) y `npm run test:e2e` (ejecuta las dos ediciones, completa en el puerto 4173 y prueba en el 4174).

## 2. Qué se vende y a quién ❓
- **Quién paga:** docentes, colegios y familias (siempre un adulto).
- **Propuesta inicial:** pago único «Pack completo» para uso docente + licencia anual por colegio. Sin suscripción al principio.
- **El precio:** decídelo tras el piloto (ver 6). Prueba dos o tres precios con grupos distintos antes de fijar uno.
- **Qué incluye cada nivel:** 
  - *Gratis:* 5 actividades, una por día, con planificador y sin conexión.
  - *Pack completo:* las 35 actividades, voz en español e inglés (más adelante, tu voz) y las novedades que añadas.
  - *Colegio:* varias aulas, factura y soporte básico.

## 3. Publicación
1. **Dominio y alojamiento:** un alojamiento de sitios estáticos con HTTPS (por ejemplo Cloudflare Pages, Netlify o GitHub Pages) y un dominio propio. El archivo `public/_headers` ya lleva las cabeceras de seguridad (CSP, HSTS…); Cloudflare Pages y Netlify las leen. GitHub Pages **no** las aplica: solo la CSP de la etiqueta meta. Detalles en `DEPLOY.md`.
2. **Dos sitios o dos rutas:** la prueba en la web pública (`dist-trial`) y la completa **en un sitio privado** (`dist`, solo para ti, hasta que exista el desbloqueo).
3. **Páginas legales** (obligatorias para vender en la UE): política de privacidad (corta: la app no recoge datos), condiciones de uso y política de devoluciones. Revísalas con tu gestoría.
4. **Antes de salir:** confirmar licencias (`LICENSES.md`) y revisar que los créditos están visibles en la app.
5. **Instalación:** la app se instala desde el navegador (Chrome/Edge en Android y escritorio, Safari en iPhone). Las tiendas de apps (Apple y Google) pueden esperar: cobran comisión, piden cuentas de desarrollador y revisión, y empaquetar la app. Revisa en su día las condiciones actuales.

## 4. Cobro y desbloqueo ❓
**Cobrar:** 
- Una plataforma que actúe como vendedora oficial y gestione el IVA europeo (Lemon Squeezy, Paddle, Gumroad y similares) te ahorra mucho trabajo a cambio de más comisión. Con Stripe lo gestionas tú. **Compara las comisiones actuales antes de elegir** (cambian).
- Darte de alta como autónoma o sociedad antes de la primera venta: consulta a tu gestoría.

**Desbloquear — diseño propuesto (sin servidor al principio):**
1. Compra → la plataforma envía un **código de licencia** por email.
2. La persona lo pega en la app (pantalla «Tengo un código»). 
3. La app **comprueba una firma** del código (criptografía de clave pública en el navegador; la clave pública va en la app y la privada solo la tienes tú) y guarda el desbloqueo en el dispositivo. Funciona sin conexión.
4. `isUnlocked(id, edition, freeIds, unlocked)` ya acepta ese valor.
5. Al desbloquear se **descarga el pack** (audios, imágenes y textos de pago) y se guarda para el modo sin conexión. Para esto hay que separar el pack en archivos que no viajen en la edición de prueba (hoy solo se podan los audios).
- *Límite honesto:* un bloqueo hecho en el navegador puede saltarse por alguien con conocimientos. Para un material de aula a precio razonable suele bastar. Si más adelante quieres protegerlo del todo, hará falta un servicio pequeño que entregue el pack solo con un código válido.
- *Códigos para colegios:* un código con fecha de caducidad y número de aulas, o un código por aula.
- *Devoluciones:* un código revocado solo puede dejar de funcionar si la app consulta a un servidor; decide si lo necesitas.

## 5. Cómo presentarlo
Una **página web aparte de la app**, pensada para docentes:
- Titular claro: «Yoga y mindfulness de 5 minutos para el aula, de lunes a viernes, en español e inglés».
- Vídeo corto o GIF de las respiraciones animadas y del panel de la semana.
- Botón **«Prueba gratis»** (abre la edición de prueba) y **«Quiero el pack completo»**.
- Garantías en una línea: sin anuncios, sin registro, sin recoger datos, funciona sin conexión, accesible.
- Un material descargable gratis (una ficha imprimible) a cambio del email, para empezar una lista de interesados. Si recoges emails, necesitas aviso de privacidad y consentimiento.
- Capturas del panel de la semana y de 2 o 3 actividades; opiniones de docentes del piloto cuando las tengas.
- Un tono cercano: quien enseña es una docente que usa esto en su clase.

## 6. Plan por fases
| Fase | Objetivo | Entregable | Señal para pasar a la siguiente |
|---|---|---|---|
| A. Publicar la prueba | Que se pueda probar | Prueba en un dominio, página con lista de espera, páginas legales | Primeras visitas y emails |
| B. Piloto | Comprobar que gusta | 5–10 docentes lo usan 2 semanas; encuesta corta | Quieren seguir usándola; testimonios |
| C. Contenido propio | Dejar el material como tuyo | Textos finales, dibujos, tu voz (`PENDIENTE-CONTENIDO.md`) | Todo revisado y con licencias claras |
| D. Cobro | Poder vender | Código de licencia, descarga del pack, plataforma de pago, devoluciones | Primera venta de prueba de principio a fin |
| E. Crecer | Más valor | Más actividades, más idiomas, licencias de colegio | Ventas y comentarios |

## 7. Extensión y escalabilidad
- **Añadir una actividad:** sigue «Añadir una lección guiada» en `ARCHITECTURE.md` (catálogo + `GUIDED` + textos + audios; los tests comprueban que cuadra todo). Las respiraciones nuevas son una escena en `src/ui/scenes/`.
- **Más idiomas:** un archivo `i18n/<idioma>.ts` (el test de paridad obliga a traducir todo) y una carpeta `public/audio/<idioma>/`. Valorar catalán, gallego, euskera, francés.
- **Más semanas o niveles:** la estructura Lunes–Viernes está en `domain/planner.ts`; ampliarla a más temas (ADR nuevo antes).
- **Contenido separado del código:** si el catálogo crece mucho (más de 50 actividades), mover los textos a archivos de datos cargados bajo demanda (así la app inicial pesa poco y el pack se descarga al desbloquear).
- **Rendimiento:** hoy ~100 kB de código; el peso está en los audios (4 MB). Con tu voz habrá que vigilar el tamaño (bitrate de los MP3).
- **Cuentas y sincronización (si llegan):** requerirían servidor, protección de datos de menores y una revisión de seguridad completa (ver `SECURITY.md`). Mi consejo: evitarlas el mayor tiempo posible.
- **Medir sin invadir:** si quieres saber visitas, usa una herramienta de estadísticas sin cookies ni datos personales, y cámbiale el texto de privacidad en consecuencia.
- **Tiendas de apps:** se puede empaquetar la PWA después sin reescribirla.

## 8. Riesgos y cosas a vigilar
- Licencias (voz inglesa, imágenes de Canva con IA): sin confirmarlas, no vender.
- Textos que no son tuyos: los de 8 actividades están en borrador mío.
- Menores: la app no recoge datos; mantenerlo así simplifica las normas de privacidad infantil. Cualquier campo de texto libre (como el bote de gratitud) guarda solo en el dispositivo.
- Dependencia de plataformas (pago, alojamiento): elegir una con exportación de datos de clientes.
- Soporte: decide cuánto tiempo dedicarás a responder dudas de docentes.

## 9. Próximos pasos inmediatos
1. Generar los 3 dibujos en Canva cuando se renueve el crédito (o hacerlo tú ya).
2. Escribir los 8 textos y pasarme el cuento original de «El Tesoro».
3. Empezar a grabar tu voz con `GUION-VOZ.md` (las 53 frases gratis primero).
4. Elegir alojamiento y dominio; subir la prueba.
5. Montar la página de presentación y la lista de espera.
