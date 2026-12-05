# ADR-0004: Actividades y textos como datos
- Estado: aceptada
- Decisión: el catálogo y los textos (ES/EN) viven en `data/`, no en el código de las escenas. Cada actividad tiene id estable `dia:nombre`.
- Consecuencias: ampliar contenido y añadir idiomas es añadir datos; los ids estables permiten guardar planes sin romperse (los desconocidos se descartan al leer).
