#!/usr/bin/env python3
"""Genera landing/index.html (ES) y landing/en/index.html (EN) a partir de tools/landing-content.json.
Los textos se editan en el JSON; el diseño (CSS y estructura) vive aquí.  Uso: python3 tools/build-landing.py"""
import json, html, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
C = json.loads((ROOT / "tools/landing-content.json").read_text(encoding="utf-8"))
e = html.escape

UI = {
    "es": {"more": "Seguir leyendo", "kids": "Para contárselo a los niños y niñas", "adults": "Para quien educa o acompaña",
           "kicker": "De lunes a viernes", "tipsk": "Por si te sirve", "home": "es", "other": "en/", "other_label": "English", "other_lang": "en", "prefix": "",
           "week_k": "La semana gratuita", "gal_k": "Dibujos de la app", "faq_k": "Dudas", "pack_k": "Dos versiones", "how_k": "En el aula", "about_k": "Sobre mí",
           "yoga_k": "Yoga y mindfulness"},
    "en": {"more": "Keep reading", "kids": "How to tell the children", "adults": "For those who teach or accompany",
           "kicker": "Monday to Friday", "tipsk": "In case it helps", "home": "en", "other": "../", "other_label": "Español", "other_lang": "es", "prefix": "../",
           "week_k": "The free week", "gal_k": "Drawings from the app", "faq_k": "Questions", "pack_k": "Two versions", "how_k": "In the classroom",
           "about_k": "About me", "yoga_k": "Yoga and mindfulness"},
}
THUMBS = ["star", "i_nube", "i_piedra", "seed", "dancer"]
TILT = ["-2", "1.5", "-1", "2", "-1.5"]
NOTE_COLORS = ["butter", "sky", "blush", "mint", "butter"]

CSS = r"""
:root {
  --bg:#f6faf2; --surface:#ffffff; --ink:#1f3a2f; --muted:#52695d; --line:#d9e4d6;
  --accent:#3f6f4f; --accent-deep:#2c5039; --accent-ink:#ffffff; --sun:#f0b24a;
  --butter:#fdf0c8; --sky:#d9ecf4; --blush:#f9dcd6; --mint:#dcefdc;
  --font-display:"Fraunces", Georgia, "Times New Roman", serif;
  --font-body:"Source Sans 3", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-hand:"Caveat", "Segoe Print", "Bradley Hand", cursive;
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {
  --bg:#121c17; --surface:#1a2a22; --ink:#eaf3ec; --muted:#a8bdb1; --line:#2c4237;
  --accent:#7fc596; --accent-deep:#4f9468; --accent-ink:#10201a; --sun:#f0b24a;
  --butter:#3a3320; --sky:#1c2f38; --blush:#3a2624; --mint:#1c3326; color-scheme:dark; } }
:root[data-theme="dark"] {
  --bg:#121c17; --surface:#1a2a22; --ink:#eaf3ec; --muted:#a8bdb1; --line:#2c4237;
  --accent:#7fc596; --accent-deep:#4f9468; --accent-ink:#10201a; --sun:#f0b24a;
  --butter:#3a3320; --sky:#1c2f38; --blush:#3a2624; --mint:#1c3326; color-scheme:dark; }
*, *::before, *::after { box-sizing:border-box; }
html { -webkit-text-size-adjust:100%; }
@media (prefers-reduced-motion: no-preference) { html { scroll-behavior:smooth; } }
body { margin:0; background:var(--bg); color:var(--ink); font:400 1.1875rem/1.65 var(--font-body); }
h1,h2,h3,h4 { font-family:var(--font-display); font-weight:600; line-height:1.15; margin:0; text-wrap:balance; letter-spacing:-.01em; }
p { margin:0; }
a { color:inherit; }
:focus-visible { outline:3px solid var(--sun); outline-offset:3px; border-radius:6px; }
.wrap { max-width:1080px; margin-inline:auto; padding-left:max(18px, env(safe-area-inset-left, 0px)); padding-right:max(18px, env(safe-area-inset-right, 0px)); }
section { position:relative; padding-block:84px; }
section[id] { scroll-margin-top:64px; }
h2 { font-size:clamp(2rem, 5vw, 3rem); margin-bottom:16px; }
.hand { font-family:var(--font-hand); font-weight:600; font-size:1.55rem; line-height:1.1; color:var(--accent); display:block; margin-bottom:6px; }
.lead { color:var(--muted); font-size:1.2rem; max-width:62ch; }

/* ondas entre secciones */
.wash { background:var(--wash); }
.wave::before { content:""; position:absolute; left:0; right:0; top:1px; height:38px; transform:translateY(-100%); background:var(--wash);
  -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 40' preserveAspectRatio='none'%3E%3Cpath d='M0 40V24C140 2 290 2 430 20S740 42 900 20 1110 4 1200 18V40Z'/%3E%3C/svg%3E") bottom/100% 100% no-repeat;
          mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 40' preserveAspectRatio='none'%3E%3Cpath d='M0 40V24C140 2 290 2 430 20S740 42 900 20 1110 4 1200 18V40Z'/%3E%3C/svg%3E") bottom/100% 100% no-repeat; }
.butter { --wash:var(--butter); } .sky { --wash:var(--sky); } .blush { --wash:var(--blush); } .mint { --wash:var(--mint); }

/* cabecera y barra fija */
header.top { padding-block:16px 6px; }
.logo { display:block; width:150px; height:auto; }
.bar { position:sticky; top:0; z-index:20; background:color-mix(in srgb, var(--bg) 92%, transparent); backdrop-filter:blur(8px); border-bottom:1px solid var(--line); padding-top:env(safe-area-inset-top, 0px); }
.nav { display:flex; gap:4px 8px; font-weight:700; font-size:1.02rem; overflow-x:auto; white-space:nowrap; scrollbar-width:thin; padding-block:6px; }
.nav a { text-decoration:none; padding:8px 14px; border-radius:999px; }
.nav a:hover { background:var(--mint); }
.nav a:last-child { margin-left:auto; border:2px solid var(--line); }

/* botones */
.btn { display:inline-block; font:700 1.1rem/1 var(--font-body); padding:17px 28px; border-radius:999px; text-decoration:none; border:2px solid var(--accent); transition:transform .12s; }
.btn.primary { background:var(--accent); color:var(--accent-ink); box-shadow:0 4px 0 var(--accent-deep); }
.btn.primary:hover { transform:translateY(2px); box-shadow:0 2px 0 var(--accent-deep); }
.btn.ghost { background:transparent; color:var(--ink); border-color:var(--ink); }
.btn.ghost:hover { background:var(--surface); }
.btn[aria-disabled="true"] { opacity:.6; cursor:default; }
.cta { display:flex; gap:14px; flex-wrap:wrap; margin-top:30px; }
.soon { margin-top:14px; color:var(--muted); font-size:1rem; }

/* hero */
.hero { padding-block:40px 96px; }
.hero .wrap { display:grid; grid-template-columns:1.05fr .95fr; gap:48px; align-items:center; }
h1 { font-size:clamp(2.6rem, 6vw, 4.4rem); margin-bottom:22px; }
.stage { position:relative; justify-self:center; width:min(100%, 360px); }
.shot { display:block; width:100%; height:auto; border-radius:34px; transform:rotate(2deg); box-shadow:0 22px 50px -22px rgba(31,58,47,.45); border:6px solid var(--surface); background:var(--surface); }
.float { position:absolute; z-index:2; height:auto; filter:drop-shadow(0 8px 10px rgba(31,58,47,.18)); }
.float.f1 { width:132px; left:-70px; top:46px; transform:rotate(-12deg); }
.float.f2 { width:84px; right:-44px; top:250px; transform:rotate(9deg); }
.float.f3 { width:150px; left:-78px; bottom:70px; transform:rotate(7deg); border-radius:22px; }

/* semana */
.days { list-style:none; margin:40px 0 0; padding:0; display:flex; flex-wrap:wrap; gap:22px 18px; justify-content:center; }
.day { width:176px; background:var(--surface); border-radius:30px 36px 28px 38px; padding:18px 14px 18px; text-align:center; transform:rotate(var(--r)); box-shadow:0 10px 24px -16px rgba(31,58,47,.5); }
.day img { width:96px; height:96px; border-radius:50%; background:var(--bg); display:block; margin:0 auto 10px; }
.day .d { font-family:var(--font-hand); font-weight:600; font-size:1.45rem; color:var(--accent); display:block; line-height:1; }
.day .n { font-family:var(--font-display); font-weight:600; font-size:1.2rem; display:block; margin:4px 0 2px; line-height:1.15; }
.day .t { color:var(--muted); font-size:.98rem; line-height:1.3; display:block; }
.tipsh { margin:72px 0 6px; font-size:clamp(1.6rem, 4vw, 2.2rem); }
.notes { list-style:none; margin:26px 0 0; padding:0; display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:22px; }
.note { background:var(--c); border-radius:6px 6px 26px 6px; padding:20px 20px 24px; transform:rotate(var(--r)); box-shadow:0 8px 18px -12px rgba(31,58,47,.5); font-size:1.08rem; line-height:1.5; }
.note b { display:block; font-family:var(--font-display); font-size:1.18rem; line-height:1.2; margin-bottom:6px; }
.note.butter { --c:var(--butter); } .note.sky { --c:var(--sky); } .note.blush { --c:var(--blush); } .note.mint { --c:var(--mint); }
.band-butter .note.butter, .butter .note.butter { --c:var(--surface); }

/* yoga y mindfulness */
.two { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:36px; margin-top:44px; align-items:start; }
.col h3 { font-size:clamp(1.55rem, 3.4vw, 2.1rem); margin-bottom:12px; }
.col p + p { margin-top:14px; }
.col details { margin-top:14px; }
.col summary { cursor:pointer; font-weight:700; color:var(--accent); list-style:none; display:inline-block; padding:6px 0; }
.col summary::-webkit-details-marker { display:none; }
.col summary::after { content:" +"; }
.col details[open] summary::after { content:" −"; }
.col details > p { margin-top:12px; }
blockquote { margin:6px 0 18px; padding:20px 24px; background:var(--surface); border-radius:28px 28px 28px 6px; font-family:var(--font-display); font-size:1.3rem; line-height:1.4; }
blockquote cite { display:block; margin-top:10px; font:600 .95rem/1.4 var(--font-body); color:var(--muted); }
.kids { margin-top:26px; background:var(--surface); border-radius:34px 28px 36px 26px; padding:24px 26px 26px; box-shadow:0 12px 26px -20px rgba(31,58,47,.55); }
.kids h4 { font-size:1.35rem; margin-bottom:10px; }
.kids .hand { font-size:1.4rem; }
.chips { list-style:none; margin:50px 0 0; padding:0; display:flex; flex-wrap:wrap; gap:10px; justify-content:center; }
.chips li { background:var(--surface); border-radius:999px; padding:9px 18px; font-weight:600; font-size:1.02rem; }
.kind { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:20px; margin-top:44px; text-align:center; }
.kind div { padding:22px 14px; border-radius:50% 46% 52% 48% / 56% 50% 50% 46%; background:var(--c); }
.kind div:nth-child(1) { --c:var(--butter); } .kind div:nth-child(2) { --c:var(--blush); } .kind div:nth-child(3) { --c:var(--mint); }
.sky .kind div:nth-child(1) { --c:var(--surface); } .sky .kind div:nth-child(3) { --c:var(--surface); }
.kind strong { display:block; font-family:var(--font-display); font-size:1.25rem; }
.kind span { color:var(--muted); font-size:1rem; line-height:1.35; display:block; margin-top:4px; }

/* dibujos */
h3.about-app { font-family:var(--font-display); font-size:1.5rem; margin:1.6em 0 .3em; }
.gallery { display:flex; flex-wrap:wrap; gap:26px; justify-content:center; margin-top:36px; align-items:flex-end; }
.gallery figure { margin:0; background:var(--surface); padding:12px 12px 8px; border-radius:14px; transform:rotate(var(--r)); box-shadow:0 12px 22px -16px rgba(31,58,47,.6); width:210px; text-align:center; }
.gallery img { width:100%; height:190px; object-fit:contain; display:block; }
.gallery figcaption { font-family:var(--font-hand); font-weight:600; font-size:1.4rem; margin-top:6px; color:var(--accent); }

/* en el aula */
.how { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:34px 52px; margin-top:38px; }
.how h3 { font-size:1.5rem; margin-bottom:8px; display:inline; background:linear-gradient(transparent 62%, color-mix(in srgb, var(--sun) 55%, transparent) 62%); }
.how p { margin-top:10px; color:var(--muted); }

/* pack */
.compare { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:30px; margin-top:40px; align-items:stretch; }
.plan { background:var(--surface); border-radius:36px 30px 38px 28px; padding:32px 30px 34px; display:flex; flex-direction:column; align-items:flex-start; }
.plan.free { border:3px dashed var(--accent); background:transparent; }
.plan.full { background:var(--surface); box-shadow:0 18px 36px -24px rgba(31,58,47,.6); border:3px solid var(--sun); }
.plan h3 { font-size:1.7rem; }
.plan .big { font-family:var(--font-display); font-size:5rem; line-height:1; margin:14px 0 4px; color:var(--accent); font-weight:600; }
.plan ul { list-style:none; padding:0; margin:18px 0 26px; display:grid; gap:9px; }
.plan li { padding-left:28px; position:relative; }
.plan li::before { content:"✓"; position:absolute; left:0; color:var(--accent); font-weight:700; }
.plan li.no { color:var(--muted); } .plan li.no::before { content:"–"; color:var(--muted); }
.plan .btn { margin-top:auto; }

/* sobre mí */
.about .wrap { display:grid; grid-template-columns:300px 1fr; gap:48px; align-items:center; }
.about img { width:100%; height:auto; max-width:300px; justify-self:center; background:var(--blush); border-radius:46% 54% 50% 50% / 52% 46% 54% 48%; padding:18px; }
.about p + p { margin-top:14px; }
.about .lead { color:var(--ink); }

/* preguntas */
.faq { display:grid; gap:12px; margin-top:30px; max-width:820px; }
.faq details { background:var(--surface); border-radius:22px; padding:6px 24px; }
.faq summary { cursor:pointer; font-weight:700; padding:14px 0; font-size:1.12rem; list-style:none; display:flex; justify-content:space-between; gap:12px; }
.faq summary::-webkit-details-marker { display:none; }
.faq summary::after { content:"+"; color:var(--accent); font-size:1.4rem; line-height:1; }
.faq details[open] summary::after { content:"−"; }
.faq details p { padding-bottom:16px; color:var(--muted); }

.final { text-align:center; padding-block:96px 100px; }
.final .lead { margin-inline:auto; }
.final .cta { justify-content:center; }
footer { padding-block:34px 40px; color:var(--muted); font-size:.98rem; }
footer .wrap { display:flex; flex-wrap:wrap; gap:8px 28px; justify-content:space-between; }
.totop { position:fixed; right:max(16px, env(safe-area-inset-right, 0px)); bottom:max(16px, env(safe-area-inset-bottom, 0px)); width:50px; height:50px; border-radius:50%; background:var(--accent); color:var(--accent-ink); display:flex; align-items:center; justify-content:center; font:700 1.4rem/1 var(--font-body); text-decoration:none; box-shadow:0 4px 0 var(--accent-deep); z-index:30; }
.totop[hidden] { display:none; }

@media (max-width: 900px) {
  section { padding-block:64px; }
  .hero .wrap, .two, .compare, .about .wrap { grid-template-columns:1fr; }
  .how { grid-template-columns:1fr; }
  .stage { margin-top:10px; }
  .float.f1 { left:-24px; } .float.f3 { left:-24px; }
  .about .wrap { gap:24px; }
}
@media (max-width: 560px) {
  .kind { grid-template-columns:1fr; }
  .day { width:calc(50% - 10px); }
  .float.f1 { width:96px; } .float.f3 { width:110px; }
  .float.f2 { right:-10px; width:62px; }
}
@media (prefers-reduced-motion: reduce) { .btn { transition:none; } }
"""

SCRIPT = """<script>
/* La prueba vive en la carpeta app/ del mismo sitio (ver tools/make-site.py): por eso la ruta es relativa.
   Si prefieres alojarla en otra dirección, pon aquí una URL https completa. Vacío = el botón muestra "muy pronto". */
var TRIAL_URL = document.documentElement.lang === "en" ? "../app/" : "app/";
var BUY_URL = "";
var CONTACT_EMAIL = "";

function safe(u) {
  if (!u) return "";
  try {
    if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) return new URL(u, location.href).href; /* ruta relativa dentro del mismo sitio */
    var x = new URL(u); return x.protocol === "https:" ? x.href : "";
  } catch (e) { return ""; }
}
function wire(ids, url, noteId) {
  var ok = safe(url), rel = ok && !/^[a-z][a-z0-9+.-]*:/i.test(url);
  ids.forEach(function (id) {
    var a = document.getElementById(id); if (!a) return;
    if (ok) {
      a.href = ok; if (!rel) { a.target = "_blank"; a.rel = "noopener"; }
      else a.addEventListener("click", function () { try { localStorage.setItem("respira-lang", document.documentElement.lang === "en" ? "en" : "es"); } catch (e) {} }); /* la app se abre en el idioma de la landing */
    }
    else { a.setAttribute("aria-disabled", "true"); a.removeAttribute("href"); a.setAttribute("role", "link"); a.addEventListener("click", function (e) { e.preventDefault(); }); }
  });
  var n = document.getElementById(noteId); if (n) n.hidden = !!ok;
}
wire(["trialBtn", "trialBtn2", "trialBtn3"], TRIAL_URL, "trialNote");
wire(["buyBtn"], BUY_URL, "buyNote");
(function () { var b = document.getElementById("totop"); function t() { b.hidden = window.scrollY < 700; } window.addEventListener("scroll", t, { passive: true }); t(); })();
if (CONTACT_EMAIL) { document.getElementById("mailText").textContent = CONTACT_EMAIL; document.getElementById("contactLine").hidden = false; }
</script>"""

FONTS = "https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Fraunces:opsz,wght@9..144,500..700&family=Source+Sans+3:wght@400;600;700&display=swap"


def rest_details(ps, ui):
    if len(ps) <= 1:
        return "".join(f"<p>{p}</p>" for p in ps)
    return f"<p>{ps[0]}</p><details><summary>{e(ui['more'])}</summary>" + "".join(f"<p>{p}</p>" for p in ps[1:]) + "</details>"


def build(lang):
    d, u = C[lang], UI[lang]
    P = u["prefix"]
    cards = d["yoga"]["cards"]
    ya, yk, ma, mk = cards
    out = []
    a = out.append
    nav = d["nav"]
    a(f'<!doctype html>\n<html lang="{lang}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{e(d["title"])}</title>')
    if d["desc"]:
        a(f'<meta name="description" content="{e(d["desc"])}">')
    a(f'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="{FONTS}">\n<style>{CSS}</style>\n</head>\n<body>')
    a(f'<header class="top" id="top"><div class="wrap"><img class="logo" src="{P}img/logo.webp" width="902" height="455" alt="{e(d["logo_alt"])}"></div></header>')
    a('<nav class="bar" aria-label="' + ("Secciones" if lang == "es" else "Sections") + '"><div class="wrap nav">'
      + f'<a href="#semana">{e(nav[0])}</a><a href="#yoga">{e(nav[1])}</a><a href="#pack">{e(nav[3])}</a><a href="#sobre-mi">{e(nav[2])}</a><a href="#faq">{e(nav[4])}</a>'
      + f'<a href="{u["other"]}" lang="{u["other_lang"]}" hreflang="{u["other_lang"]}">{u["other_label"]}</a></div></nav>')
    a("<main>")
    h = d["hero"]
    a(f'''<section class="hero"><div class="wrap"><div>
  <span class="hand">{e(u["kicker"])}</span>
  <h1>{e(h["h1"])}</h1>
  <p class="lead">{e(h["lead"])}</p>
  <div class="cta"><a class="btn primary" id="trialBtn" href="#">{e(h["cta1"])}</a><a class="btn ghost" href="#pack">{e(h["cta2"])}</a></div>
  <p class="soon" id="trialNote" hidden>{e(h["soon"])}</p>
</div>
<div class="stage"><img class="float f1" src="{P}img/starfish.webp" alt="" width="132" height="122"><img class="float f2" src="{P}img/balloonred.webp" alt="" width="78" height="138"><img class="shot" src="{P}img/{'semana' if lang == 'es' else 'semana-en'}.webp" width="804" height="{2030 if lang == 'es' else 1975}" alt="{e(h["shot_alt"])}"></div>
</div></section>''')
    w = d["week"]
    a(f'<section class="butter wash wave" id="semana"><div class="wrap"><span class="hand">{e(u["week_k"])}</span><h2>{e(w["h2"])}</h2><p class="lead">{e(w["lead"])}</p><ol class="days">')
    for i, (dn, n, t) in enumerate(w["days"]):
        a(f'<li class="day" style="--r:{TILT[i]}deg"><img src="{P}img/th/{THUMBS[i]}.webp" alt="" width="96" height="96"><span class="d">{e(dn)}</span><span class="n">{e(n)}</span><span class="t">{e(t)}</span></li>')
    a(f'</ol><h3 class="tipsh">{e(w["tipsh"])}</h3><ul class="notes">')
    for i, (b, t) in enumerate(w["tips"]):
        a(f'<li class="note {NOTE_COLORS[i]}" style="--r:{[-1.5, 1, -.8, 1.6, -1][i]}deg"><b>{e(b)}</b>{e(t)}</li>')
    a("</ul></div></section>")
    y = d["yoga"]
    a(f'<section class="sky wash wave" id="yoga"><div class="wrap"><span class="hand">{e(u["yoga_k"])}</span><h2>{e(y["h2"])}</h2><p class="lead">{e(y["lead"])}</p><div class="two">')
    # Yoga
    a(f'<div class="col"><span class="hand">{e(ya["tag"].split("·")[0].strip())}</span><h3>{e(ya["h3"])}</h3>{rest_details(ya["ps"], u)}'
      f'<div class="kids"><span class="hand">{e(u["kids"])}</span><h4>{e(yk["h3"])}</h4>{rest_details(yk["ps"], u)}</div></div>')
    # Mindfulness
    a(f'<div class="col"><span class="hand">{e(ma["tag"].split("·")[0].strip())}</span><h3>{e(ma["h3"])}</h3><blockquote>{e(ma["quote"])}<cite>{e(ma["cite"])}</cite></blockquote>{rest_details(ma["ps"], u)}'
      f'<div class="kids"><span class="hand">{e(u["kids"])}</span><h4>{e(mk["h3"])}</h4><p>{mk["ps"][0]}</p><details><summary>{e(u["more"])}</summary><h4 style="margin-top:14px">{e(mk["h4"])}</h4>' + "".join(f"<p>{p}</p>" for p in mk["ps"][1:]) + '</details></div></div>')
    a('</div>')
    a(f'<ul class="chips" aria-label="{e(y["chips_label"])}">' + "".join(f"<li>{e(c)}</li>" for c in y["chips"]) + "</ul>")
    a(f'<div class="kind" aria-label="{e(y["kind_label"])}">' + "".join(f"<div><strong>{e(s)}</strong><span>{e(t)}</span></div>" for s, t in y["kind"]) + "</div></div></section>")
    g = d["gallery"]
    a(f'<section class="blush wash wave" id="dibujos"><div class="wrap"><span class="hand">{e(u["gal_k"])}</span><h2>{e(g["h2"])}</h2><div class="gallery">')
    for i, (src, alt, cap, wd, ht) in enumerate(g["figs"]):
        a(f'<figure style="--r:{[-2.5, 1.5, -1, 2.5][i % 4]}deg"><img src="{P}img/{src}" width="{wd}" height="{ht}" alt="{e(alt)}"><figcaption>{e(cap)}</figcaption></figure>')
    a("</div></div></section>")
    k = d["how"]
    a(f'<section id="como"><div class="wrap"><span class="hand">{e(u["how_k"])}</span><h2>{e(k["h2"])}</h2><div class="how">' + "".join(f"<div><h3>{e(t)}</h3><p>{e(p)}</p></div>" for t, p in k["items"]) + "</div></div></section>")
    pk = d["pack"]
    a(f'<section class="mint wash wave" id="pack"><div class="wrap"><span class="hand">{e(u["pack_k"])}</span><h2>{e(pk["h2"])}</h2><p class="lead">{e(pk["lead"])}</p><div class="compare">')
    for i, pl in enumerate(pk["plans"]):
        cls = "free" if i == 0 else "full"
        lis = "".join(f'<li{" class=no" if no else ""}>{e(t)}</li>' for t, no in zip(pl["li"], pl["no"]))
        btn = f'<a class="btn ghost" id="trialBtn2" href="#">{e(pl["btn"])}</a>' if i == 0 else f'<a class="btn primary" id="buyBtn" href="#">{e(pl["btn"])}</a><p class="soon" id="buyNote" hidden>{e(pk["soon"])}</p>'
        a(f'<div class="plan {cls}"><h3>{e(pl["h3"])}</h3><div class="big">{e(pl["big"])}</div><p>{e(pl["sub"])}</p><ul>{lis}</ul>{btn}</div>')
    a("</div></div></section>")
    ab = d["about"]
    a(f'<section class="about" id="sobre-mi"><div class="wrap"><img src="{P}img/girl.webp" width="330" height="397" alt=""><div><span class="hand">{e(u["about_k"])}</span><h2>{e(ab["h2"])}</h2>' + "".join(f'<p class="lead">{e(p)}</p>' for p in ab["ps"]) + (f'<h3 class="about-app">{e(ab["app"]["h3"])}</h3><p class="lead"><em>{e(ab["app"]["lead"])}</em></p>' + "".join(f'<p class="lead">{e(p)}</p>' for p in ab["app"]["ps"]) if "app" in ab else "") + "</div></div></section>")
    q = d["faq"]
    a(f'<section class="sky wash wave" id="faq"><div class="wrap"><span class="hand">{e(u["faq_k"])}</span><h2>{e(q["h2"])}</h2><div class="faq">' + "".join(f"<details><summary>{e(s)}</summary><p>{e(t)}</p></details>" for s, t in q["items"]) + "</div></div></section>")
    f = d["final"]
    contact = f["contact"].replace("{mail}", '<span id="mailText"></span>')
    a(f'<section class="final blush wash wave"><div class="wrap"><h2>{e(f["h2"])}</h2><p class="lead">{e(f["lead"])}</p><div class="cta"><a class="btn primary" id="trialBtn3" href="#">{e(f["btn"])}</a></div><p class="soon" id="contactLine" hidden>{contact}</p></div></section>')
    a("</main>")
    a(f'<footer><div class="wrap"><span>{e(d["footer"][0])}</span><span>{e(d["footer"][1])}</span></div><a class="totop" id="totop" href="#top" hidden aria-label="{e(d["totop"])}"><span aria-hidden="true">↑</span></a></footer>')
    a(SCRIPT + "\n</body>\n</html>\n")
    return "\n".join(out)


for lang, path in (("es", "landing/index.html"), ("en", "landing/en/index.html")):
    (ROOT / path).write_text(build(lang), encoding="utf-8")
    print("escrito", path)
