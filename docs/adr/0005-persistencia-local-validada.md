# ADR-0005: Persistencia local con validación
- Estado: aceptada
- Decisión: localStorage detrás de `infra/storage` con respaldo en memoria si falla. Todo lo leído se valida (forma, tamaño, ids conocidos).
- Consecuencias: sin datos personales ni servidor. El plan no se comparte entre dispositivos; sincronizar sería un ADR futuro con revisión de privacidad.
