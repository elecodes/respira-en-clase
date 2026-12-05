# Accesibilidad

Objetivo: WCAG 2.2 nivel AA.

## Qué se comprueba automáticamente (`tests/e2e/a11y.spec.ts`)
- **axe-core** (WCAG 2.0/2.1/2.2 A y AA + buenas prácticas) en las 16 pantallas, en tema claro y oscuro y con movimiento reducido: sin infracciones (contraste, nombres, roles, etiquetas, tamaño de objetivos…).
- **Teclado:** se llega a «Empezar» con Tab y se activa con Enter; marcar una actividad con la barra espaciadora no pierde el foco; al abrir una actividad el foco pasa al título y al volver, al título del plan.
- **Barra de progreso** con nombre y valor.

## Decisiones
- Los textos dinámicos (palabra grande, cuenta atrás, frases de las lecciones) están en regiones `aria-live="polite"`.
- Los dibujos son decorativos (`aria-hidden`); el escenario lleva una etiqueta con el nombre de la actividad.
- `prefers-reduced-motion` desactiva animaciones y transiciones.
- Botones de al menos 36 px de alto; contraste verificado en ambos temas.
- El idioma del documento (`lang`) cambia con el idioma de la app.

## Pendiente (no se puede automatizar)
- Revisión con un lector de pantalla real (VoiceOver, TalkBack, NVDA): comprobar que el anuncio de la cuenta atrás cada segundo no resulta pesado (si lo es, anunciar solo la palabra).
- Prueba con niños y docentes en el aula (tamaño de los botones al tacto, legibilidad en un proyector).
- Revisar los textos con alguien que lea fácil: frases cortas, vocabulario infantil.
