# ADR-0003: Arquitectura por capas con dominio puro
- Estado: aceptada
- Decisión: capas `domain`, `data`, `infra`, `ui`, `app`; `domain` sin dependencias de entorno, verificado por ESLint.
- Consecuencias: la lógica (ciclos, planificador) se prueba sin navegador; cambiar almacenamiento o voz no toca las reglas.
