# Despliegue
La app es 100 % estática: `npm run build` genera `dist/`. Se puede alojar en cualquier hosting estático **con HTTPS** (obligatorio para instalar la PWA y para el service worker). Las rutas son relativas (`base: "./"`), así que funciona también en una subcarpeta (por ejemplo GitHub Pages).

## Opciones gratuitas
- **Cloudflare Pages / Netlify:** conectar el repositorio, comando `npm run build`, carpeta `dist`. Usan `public/_headers` tal cual.
- **GitHub Pages:** subir `dist/` (no admite cabeceras propias; queda solo la CSP de `index.html`).

## Cabeceras (ver `public/_headers`)
CSP estricta, `nosniff`, `Referrer-Policy: no-referrer`, `Permissions-Policy` sin cámara/micrófono/ubicación, HSTS, y caché larga solo para `assets/` (con hash); `sw.js` e `index.html` sin caché para que las actualizaciones lleguen.

## Después de desplegar
1. Abrir la URL, comprobar «Instalar» en el navegador.
2. Modo avión → reabrir: debe funcionar entera.
3. Ejecutar la comprobación de cabeceras en https://securityheaders.com y revisar que no hay errores de CSP en la consola.
4. Antes de publicar: completar `docs/LICENSES.md`.

## Landing + prueba en un solo sitio
`npm run site` monta `site/` (landing en `/`, edición de prueba en `/app/`, cabeceras en `site/_headers`: la CSP estricta solo para `/app/*`). Se sube la carpeta entera. Los botones de la landing usan la ruta relativa `app/` (en inglés `../app/`), así que no hay que configurar ninguna URL.

<!-- despliegue Cloudflare: 2026-12-09T09:40:57Z -->
<!-- reconectado: 2026-12-09T09:48:27Z -->
<!-- push tras reconexion: 2026-12-09T09:54:36Z -->
<!-- build desde main: 2026-12-09T10:37:36Z -->
<!-- produccion en main: 2026-12-09T10:51:52Z -->
