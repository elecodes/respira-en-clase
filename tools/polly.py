#!/usr/bin/env python3
"""Genera las voces de «Respira en clase» con Amazon Polly (neuronal): Lucía (es-ES) y Emma (en-GB).

Lee docs/guion-voz.csv, se salta lo que ya está grabado con tu voz y deja los MP3 en
polly-out/<es|en>/<archivo> (mismos nombres que public/audio). Necesita tus credenciales de AWS
(`aws configure` o variables de entorno); NUNCA las pegues en el chat ni en el repositorio.

Uso:
  python tools/polly.py --dry-run                 # solo cuenta frases y caracteres
  python tools/polly.py --only "nube_0*"          # prueba con unas pocas frases
  python tools/polly.py                           # todo (se salta lo ya generado)
  python tools/polly.py --lang en --rate-en 88    # solo inglés, más despacio

Entonación más natural (frases largas):
  python tools/polly.py --compare "tensa_02*" --dry-run   # cuenta lo que costaría la prueba A/B/C
  python tools/polly.py --compare "tensa_02*"             # genera 3 variantes de la misma frase
  python tools/polly.py --natural --only "tensa_*"        # versión definitiva con pausas naturales
"""
from __future__ import annotations
import argparse, csv, fnmatch, re, sys
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
VOICES = {"es": ("Lucia", "es-ES"), "en": ("Emma", "en-GB")}
# Lo que ya está grabado con tu voz (igual que RECORDED en tools/voice-script.ts): no se toca.
RECORDED = {"es": re.compile(r"^(botella_0[1-8]|breath/(in|out|hold))\.mp3$"), "en": re.compile(r"^$")}
FREE_NEURAL_CHARS = 1_000_000  # capa gratuita mensual de voces neuronales (12 primeros meses)


def ssml(text: str, lang: str, rate: int) -> str:
    t = escape(text)
    if lang == "en":
        t = t.replace("Yogui", "Yogi")  # que Polly lo pronuncie como en inglés
    return f'<speak><prosody rate="{rate}%">{t}</prosody></speak>'


PAUSES = {".": 450, "!": 450, "?": 450, "…": 650, ":": 320, ";": 280, ",": 200}


def natural(text: str, lang: str, rate: int) -> str:
    """Prepara el texto para que se oiga como lo leería una persona: sin comillas ni paréntesis,
    con pausas cortas (<break>) tras cada coma, dos puntos y punto. Neuronal admite <break> y rate/volume."""
    t = text.replace("«", "").replace("»", "").replace("“", "").replace("”", "").replace("(", ", ").replace(")", ", ")
    t = re.sub(r"\s+", " ", t).strip()
    if lang == "en":
        t = t.replace("Yogui", "Yogi")
    out, buf = [], ""
    for ch in t:
        buf += ch
        if ch in PAUSES:
            out.append(escape(buf.strip()) + f'<break time="{PAUSES[ch]}ms"/>')
            buf = ""
    if buf.strip(): out.append(escape(buf.strip()))
    body = " ".join(out)
    body = re.sub(r'(<break time="\d+ms"/>\s*)+(<break time="(\d+)ms"/>)', lambda m: m.group(2), body)  # no apilar pausas
    body = re.sub(r'<break time="\d+ms"/>$', "", body)
    return f'<speak><prosody rate="{rate}%">{body}</prosody></speak>'


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--lang", choices=["es", "en", "all"], default="all")
    ap.add_argument("--only", help="patrón del nombre de archivo, p. ej. 'nube_0*' o 'breath/*'")
    ap.add_argument("--rate-es", type=int, default=90, help="velocidad en %% (100 = normal)")
    ap.add_argument("--rate-en", type=int, default=90, help="velocidad en %% (Emma va rápida: 90 recomendado)")
    ap.add_argument("--region", default="eu-west-2", help="región de AWS con voces neuronales (Londres por defecto)")
    ap.add_argument("--out", default=str(Path.cwd() / "polly-out"))
    ap.add_argument("--natural", action="store_true", help="pausas naturales y sin comillas/paréntesis (recomendado para frases largas)")
    ap.add_argument("--compare", metavar="PATRÓN", help="genera 3 variantes de las frases que coincidan, para elegir de oído (compare/ A,B,C)")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--force", action="store_true", help="volver a generar aunque el archivo exista")
    a = ap.parse_args()

    here = Path(__file__).resolve().parent
    csv_path = next((c for c in (ROOT / "docs" / "guion-voz.csv", here / "guion-voz.csv", Path.cwd() / "guion-voz.csv") if c.exists()), None)
    if not csv_path: sys.exit("No encuentro guion-voz.csv: ponlo en la misma carpeta que polly.py.")
    rows = list(csv.DictReader(open(csv_path, encoding="utf-8")))
    todo = []
    for r in rows:
        lang, f, text = r["idioma"], r["archivo"], r["texto"].strip()
        if a.lang != "all" and lang != a.lang: continue
        if lang not in VOICES or not text or RECORDED[lang].match(f): continue
        if a.only and not fnmatch.fnmatch(f, a.only): continue
        if a.compare and not fnmatch.fnmatch(f, a.compare): continue
        todo.append((lang, f, text))
    chars = sum(len(t) for _, _, t in todo) * (3 if a.compare else 1)
    print(f"{len(todo)} frases, {chars} caracteres (gratis: {FREE_NEURAL_CHARS:,} al mes) -> {'DENTRO' if chars < FREE_NEURAL_CHARS else 'SE PASA'} de la capa gratuita")
    if a.dry_run:
        for lang, f, t in todo[:5]: print(f"  {lang}/{f}: {t[:70]}")
        return 0

    import boto3  # pip install boto3
    polly = boto3.client("polly", region_name=a.region)
    for lang, (voice, code) in VOICES.items():
        if a.lang in ("all", lang):
            ok = polly.describe_voices(Engine="neural", LanguageCode=code)["Voices"]
            if voice not in [v["Id"] for v in ok]:
                sys.exit(f"{voice} (neuronal, {code}) no está disponible en {a.region}. Prueba con --region (p. ej. eu-west-1, eu-central-1, us-east-1).")
    out = Path(a.out); done = skipped = 0
    for i, (lang, f, text) in enumerate(todo, 1):
        rate = a.rate_en if lang == "en" else a.rate_es
        if a.compare:  # A: como ahora · B: igual con velocidad normal · C: pausas naturales a velocidad normal
            variants = {"A_actual": ssml(text, lang, rate), "B_rapida": ssml(text, lang, 100), "C_natural": natural(text, lang, 100)}
        else:
            variants = {"": natural(text, lang, rate) if a.natural else ssml(text, lang, rate)}
        for tag, doc in variants.items():
            dest = out / ("compare" if a.compare else "") / lang / (f"{Path(f).stem}_{tag}.mp3" if tag else f)
            if dest.exists() and not a.force: skipped += 1; continue
            dest.parent.mkdir(parents=True, exist_ok=True)
            resp = polly.synthesize_speech(Text=doc, TextType="ssml", VoiceId=VOICES[lang][0],
                                           Engine="neural", OutputFormat="mp3", SampleRate="24000")
            dest.write_bytes(resp["AudioStream"].read()); done += 1
            print(f"[{i}/{len(todo)}] {dest.relative_to(out)}")
    print(f"Listo: {done} generados, {skipped} ya existían. Carpeta: {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
