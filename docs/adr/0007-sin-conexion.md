# ADR-0007: Funcionamiento sin conexión (service worker propio)
- Estado: aceptada
- Contexto: se usa en aulas con wifi irregular; todo el contenido (imágenes, voz) es propio y pesa ~4 MB; sin servidor ni cuentas.
- Decisión: service worker mínimo generado en el build (`tools/precache.ts`, plugin en `vite.config.ts`). Precachea todo el contenido de `dist/` (menos mapas y `_headers`), «caché primero», navegaciones sirven `index.html`, `ignoreVary` para no depender de cabeceras del servidor, no intercepta otros orígenes. Versión de caché = hash del contenido.
- Actualizaciones: el service worker nuevo se instala en segundo plano y se activa al cerrar y volver a abrir la app. No hay `skipWaiting` automático para no interrumpir una sesión de respiración en marcha.
- Alternativas: `vite-plugin-pwa`/Workbox (más dependencias y superficie; el caso es simple).
- Consecuencias: cada despliegue vuelve a descargar todo lo que cambió (el contenido va por hash). Si el contenido crece mucho (más audio), pasar a caché por demanda para lo pesado y revisar este ADR.
