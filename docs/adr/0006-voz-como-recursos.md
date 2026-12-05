# ADR-0006: Voz como archivos con manifiesto
- Estado: aceptada (pendiente de decidir la fuente)
- Contexto: hoy voz neuronal Piper; la autora grabará su voz o probará ElevenLabs.
- Decisión: un archivo de audio por frase con id estable (ES-resp-01…) y un manifiesto; `infra/audio` solo conoce ids. Respaldo: voz del dispositivo.
- Consecuencias: cambiar de voz = reemplazar archivos; revisar licencia de cada fuente antes de publicar (`docs/LICENSES.md`).
