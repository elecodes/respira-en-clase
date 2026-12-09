#!/usr/bin/env python3
"""Monta `site/`: la landing en la raíz y la edición de prueba en `site/app/`.
Se sube esa única carpeta a un hosting estático con HTTPS (Netlify, Cloudflare Pages...).
Uso (desde la raíz del proyecto):  npm run site
"""
import shutil, subprocess, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
def run(*cmd): 
    print("·", " ".join(cmd)); subprocess.run(cmd, cwd=root, check=True)

run("npm", "run", "build:trial")
run("python3", "tools/build-landing.py")
site = root / "site"
shutil.rmtree(site, ignore_errors=True)
shutil.copytree(root / "landing", site)
shutil.copytree(root / "dist-trial", site / "app")

# Cabeceras: la CSP estricta es solo de la app (la landing lleva estilos y un script propios en línea).
app_headers, lines, cur = [], (root / "public" / "_headers").read_text(encoding="utf-8").splitlines(), None
out = ["# Generado por tools/make-site.py", "/*", "  X-Content-Type-Options: nosniff", "  Referrer-Policy: no-referrer", "  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()", ""]
for ln in lines:
    if ln.startswith("#") or not ln.strip():
        out.append(ln if ln.startswith("#") is False and not ln.strip() else ""); continue
    if not ln.startswith(" "):
        path = "/app/*" if ln.strip() == "/*" else "/app" + ln.strip()
        out.append(path)
    else:
        out.append(ln)
(site / "_headers").write_text("\n".join(out) + "\n", encoding="utf-8")
(site / "app" / "_headers").unlink(missing_ok=True)
# Quien abrió antes la app completa en la raíz de este mismo dominio conserva un service worker viejo (/sw.js) que bloquea /app/:
# landing/sw.js lo sustituye por uno que se borra a sí mismo y vacía las cachés.
with (site / "_headers").open("a", encoding="utf-8") as h: h.write("\n/sw.js\n  Cache-Control: no-cache\n")
# version.txt: qué commit contiene esta publicación (se abre en /version.txt para saber qué versión está en línea)
sha = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=root, capture_output=True, text=True).stdout.strip() or "desconocido"
(site / "version.txt").write_text(f"commit {sha}\n", encoding="utf-8")
size = sum(f.stat().st_size for f in site.rglob("*") if f.is_file()) / 1e6
print(f"Listo: {site} ({size:.0f} MB). Sube esa carpeta al hosting.")
