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


## Publicación actual (Cloudflare Workers)

- Dirección: **https://respira.elecodes.online/** (landing) y **https://respira.elecodes.online/app/** (versión de prueba). Alternativa: `respira-en-clase.gelenmp.workers.dev`.
- Cada `push` a `main` compila y publica solo.
- Ajustes del proyecto en Cloudflare (Settings → Builds):
  - Production branch: `main`
  - Build command: `rm -rf .wrangler dist && npm ci && npm run site`
  - Deploy command: `npx wrangler deploy --assets ./site --name respira-en-clase --compatibility-date 2026-12-01`
  - Variable: `NODE_VERSION` = `22`
- `https://respira.elecodes.online/version.txt` dice qué commit está en línea.
- La edición completa **no** se publica aquí. Pendiente: servirla detrás de Cloudflare Access para revisarla en privado.
- Si una publicación vieja deja la app en «Cargando…», se arregla sola a los 5 s (`public/heal.js`); la raíz lleva un `sw.js` que limpia service workers antiguos.
