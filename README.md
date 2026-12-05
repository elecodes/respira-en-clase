# Respira en clase

Respiraciones guiadas, relajación y mindfulness para niños en el aula (ES/EN), basadas en el material «Yoga y Mindfulness mini in the Classroom». Lunes a viernes, una app instalable (PWA) que funciona sin conexión.

## Arranque rápido
```bash
npm install
npm run dev        # desarrollo en http://localhost:5173
npm test           # tests unitarios (Vitest)
npm run test:e2e   # tests de extremo a extremo (Playwright)
npm run lint && npm run typecheck
npm run build      # edición completa en dist/
npm run build:trial  # edición de prueba (5 actividades gratis) en dist-trial/
npm run voice-script # guion para grabar tu voz (docs/GUION-VOZ.md)
```
Requiere Node 22+.

## Estado
Migración completa: 41 actividades de lunes a viernes (11 respiraciones y 30 lecciones), planificador, PWA sin conexión, accesibilidad y auditoría de seguridad. Hay dos ediciones: la completa y la de prueba. Lo que falta (textos propios, dibujos, tu voz, cobro y publicación) está en `docs/PENDIENTE-CONTENIDO.md` y `docs/HOJA-DE-RUTA.md`. El prototipo antiguo queda en `legacy/` solo como referencia.

## Instalar y usar sin conexión
La app es una PWA: desde el navegador (con HTTPS) se puede «Instalar» y después funciona sin conexión. Ver `docs/DEPLOY.md`.

## Documentación
- `docs/HOJA-DE-RUTA.md` prueba gratuita, publicación, cobro y escalado
- `docs/PENDIENTE-CONTENIDO.md` textos, dibujos y voz que aporta la autora
- `docs/GUION-VOZ.md` guion completo para grabar la voz
- `docs/ARCHITECTURE.md` capas, reglas de dependencia, cómo añadir una actividad
- `docs/adr/` decisiones de arquitectura (ADR)
- `docs/ACCESSIBILITY.md` qué se comprueba y qué falta revisar a mano
- `docs/DEPLOY.md` cómo publicarla
- `SECURITY.md` modelo de amenazas, OWASP, privacidad infantil
- `CHANGELOG.md` cambios por versión
- `docs/LICENSES.md` licencias y atribuciones (pendientes de verificar)
