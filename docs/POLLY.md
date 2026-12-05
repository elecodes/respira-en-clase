# Voces con Amazon Polly (Lucía en español, Emma en inglés)

Elegidas el 1/12/2026 tras comparar muestras. Tu voz grabada (Botella de la Calma, Inhala, Exhala, Pausa) **no se toca**.

## Qué necesitas (una sola vez)
1. Una cuenta de AWS y, en IAM, un usuario con permiso solo para Polly (`polly:SynthesizeSpeech` y `polly:DescribeVoices`).
2. Python 3 y `pip install boto3 awscli`, luego `aws configure` con las claves de ese usuario. **Las claves no se pegan en el chat ni se guardan en el repositorio.**

## Cómo se usa
```
python tools/polly.py --dry-run              # cuenta frases y caracteres (≈39.000: cabe en la capa gratuita)
python tools/polly.py --only "nube_0*"       # prueba con las 8 frases de «La nube»
python tools/polly.py                        # todo; se salta lo ya generado
```
Deja los MP3 en `polly-out/es/` y `polly-out/en/`, con los mismos nombres que `public/audio`. Si Lucía o Emma no están en la región por defecto (`eu-west-2`, Londres) el script lo avisa; prueba `--region eu-west-1` o `us-east-1`.

## Ajustes
- Velocidad: Emma y Lucía van al 90 % (`--rate-en 88` y `--rate-es 85` para más calma; 100 es normal). En la prueba del 2/12 Lucía al 100 % le pareció algo rápida.
- En inglés, «Yogui» se pronuncia como «Yogi».

## Después
Me mandas la carpeta `polly-out`; yo igualo el volumen, la paso a 22 kHz, la conecto en la app, actualizo el guion de voz y la licencia (`docs/LICENSES.md`) y paso los tests.

## Pendiente de comprobar
- Condiciones del servicio de Polly para audio incluido en una app de pago (AWS dice que el audio es tuyo y se puede guardar y reutilizar; no se ha verificado la venta dentro de una app).
- Capa gratuita neuronal: 1 millón de caracteres al mes los 12 primeros meses (cuentas antiguas); las cuentas nuevas desde julio de 2025 usan créditos. Mira tu consola.
