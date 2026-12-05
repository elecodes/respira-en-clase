# Seguridad y privacidad

## Modelo de amenazas (resumen)
App estática, sin cuentas, sin servidor propio, sin datos personales, usada por niños. Activos: integridad del contenido, privacidad de los menores, disponibilidad en el aula. Entradas no confiables: localStorage (manipulable), parámetros de URL, futuros archivos de audio/datos de terceros.

## Controles (OWASP Top 10 / ASVS)
| Riesgo | Control |
|---|---|
| A03 Inyección / XSS | Sin `innerHTML`/`eval` (ESLint lo prohíbe); texto con `textContent`; CSP `script-src 'self'` |
| A05 Configuración | CSP estricta en `index.html` y en `public/_headers` (+ nosniff, Referrer-Policy, Permissions-Policy, HSTS); service worker solo del mismo origen (`worker-src 'self'`), sin interceptar otros sitios |
| A06 Componentes vulnerables | Pocas dependencias, versiones fijadas con `package-lock`, `npm audit` en CI, Dependabot |
| A08 Integridad de datos | Validación estricta de lo leído de localStorage (`infra/storage`) con tests |
| A09 Registro | Sin telemetría; errores solo en consola |
| Privacidad infantil (RGPD, LOPDGDD, COPPA) | Sin analítica ni cookies de terceros, sin cuentas ni datos personales; sin fuentes ni scripts de CDN en ejecución |
| Cadena de suministro | Activos propios locales (imágenes, audio); licencias en `docs/LICENSES.md` |

## Auditoría (23/11/2026)
| Comprobación | Resultado |
|---|---|
| `npm audit` (con y sin dev) | 0 vulnerabilidades; la app no tiene dependencias de ejecución |
| `innerHTML`/`outerHTML`/`eval`/`document.write` en `src`, `tools` e `index.html` | Ninguno (solo comentarios); ESLint lo prohíbe; 0 apariciones en `dist` |
| URLs externas, claves o secretos | Ninguno (solo espacios de nombres XML) |
| CSP de `index.html` = CSP de `public/_headers` | Verificado por test (`tests/unit/security.test.ts`); sin `unsafe-eval`, sin orígenes externos |
| Script inyectado en tiempo de ejecución | Bloqueado por la CSP (test e2e, `tests/e2e/security.spec.ts`) |
| `localStorage` manipulado (HTML, tipos erróneos, claves extrañas) | Se ignora o sanea; no ejecuta código (test e2e + `parsePlan`/`parseVoice`) |
| Dependencias | Dependabot semanal (`.github/dependabot.yml`) y `npm audit` en CI |
| Hallazgos | Ninguno crítico. `style-src 'unsafe-inline'` es necesario por los estilos en línea de los SVG; riesgo bajo (sin scripts), a revisar si se migra a clases |

## Pendiente
- Comprobación de cabeceras tras el primer despliegue (`docs/DEPLOY.md`).
- Si algún día hay sincronización o cuentas: nuevo ADR y revisión de privacidad (consentimiento parental).
- Informe de vulnerabilidades: abrir un aviso privado en el repositorio.
