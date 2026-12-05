/**
 * Genera el guion para grabar la voz propia: `docs/GUION-VOZ.md` y `docs/guion-voz.csv`.
 * Cubre todos los archivos de `public/audio/<idioma>/` con el texto exacto que dice la app hoy.
 * Uso: `npm run voice-script` (vuelve a ejecutarlo cuando cambies textos).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { ACTIVITIES } from "../src/data/activities";
import { FREE_IDS } from "../src/data/edition";
import { GUIDED } from "../src/data/extra";
import { en } from "../src/data/i18n/en";
import { es } from "../src/data/i18n/es";
import type { Messages } from "../src/data/i18n";
import { YOGUI_POSES } from "../src/data/lessons";

type Lang = "es" | "en";
interface Clip { file: string; text: string; note?: string }
interface Group { title: string; free: boolean; clips: Clip[] }

const NUMBERS: Record<Lang, string[]> = {
  es: ["dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"],
  en: ["two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"],
};
const nn = (i: number): string => String(i).padStart(2, "0");
const isFree = (variant: string): boolean => FREE_IDS.some((id) => id.endsWith(`:${variant}`));
const title = (m: Messages, variant: string): string => (m.extra as Record<string, { title: string }>)[variant]?.title ?? variant;

function groups(lang: Lang): Group[] {
  const m: Messages = lang === "es" ? es : en, b = m.breath, out: Group[] = [];
  const breath: Clip[] = [
    { file: "breath/in.mp3", text: b.inhale, note: "Una palabra, tranquila. Se dice cada vez que empieza la inspiración." },
    { file: "breath/out.mp3", text: b.exhale, note: "Se dice cada vez que empieza la espiración." },
    { file: "breath/hold.mp3", text: b.hold, note: "Cuando se retiene el aire." },
    ...NUMBERS[lang].map((w, i): Clip => ({ file: `breath/n${i + 2}.mp3`, text: w, note: `El número ${i + 2}. Cuenta los segundos en voz baja y pausada.` })),
    ...b.mantras.flatMap((mt, mi) => mt.units.map((u, ui): Clip => ({ file: `breath/m${mi}_${ui}.mp3`, text: u.replace("-", ""), note: ui === 0 ? `Mantra «${mt.full}»: una sílaba o palabra por dedo, a ritmo constante.` : undefined }))),
  ];
  out.push({ title: "Respiraciones (se usan en todas las respiraciones del lunes)", free: true, clips: breath });
  out.push({ title: "La nube", free: true, clips: m.lessons.nube.map((t, i): Clip => ({ file: `nube_${nn(i + 1)}.mp3`, text: t })) });
  out.push({ title: "De semilla a árbol", free: true, clips: m.lessons.semilla.map((t, i): Clip => ({ file: `semilla_0${i + 1}.mp3`, text: t[1] ?? "", note: `Postura: ${t[0] ?? ""}` })) });
  out.push({ title: "Yogui dice", free: true, clips: [{ file: "yogui_prefix.mp3", text: m.days.friSays, note: "Se dice antes de cada postura cuando «Yogui dice»." }, ...YOGUI_POSES.map((p, i): Clip => ({ file: `yogui_${p}.mp3`, text: m.lessons.yogui[i] ?? "" })), ...m.days.friRoundText.map((t, i): Clip => ({ file: `yogui_cierre_0${i + 1}.mp3`, text: t, note: i === 0 ? "Última ronda tranquila (fuera del juego). Voz más suave y despacio." : undefined }))] });
  for (const id of Object.keys(GUIDED)) {
    const t = (m.extra as unknown as Record<string, { steps: string[]; names?: string[] }>)[id]!;
    out.push({ title: title(m, id), free: isFree(id), clips: t.steps.map((s, i): Clip => ({ file: `${id}_${nn(i + 1)}.mp3`, text: t.names ? `${t.names[i]}. ${s}` : s })) });
  }
  const s = m.extra.semaforo;
  out.push({ title: s.title, free: isFree("semaforo"), clips: [
    { file: "semaforo_green.mp3", text: s.green }, { file: "semaforo_yellow.mp3", text: s.yellow },
    ...s.poseWord.map((pw, i): Clip => ({ file: `semaforo_red_${i}.mp3`, text: s.redPose.replace("{pose}", pw) })),
  ] });
  return out;
}

const esc = (s: string): string => `"${s.replaceAll('"', '""')}"`;
const csv = ["idioma,archivo,grupo,gratis,texto"];
let md = `# Guion para grabar tu voz

Generado automáticamente desde los textos de la app (\`npm run voice-script\`). Si cambias un texto, vuelve a generarlo.

## Cómo grabar
1. Lugar silencioso, sin eco (un armario con ropa o una manta sobre la cabeza ayudan). Misma distancia al micrófono en toda la sesión; el del móvil sirve si lo apoyas.
2. Lee **exactamente** el texto de cada fila, con voz calmada y sin prisa. Deja un segundo de silencio antes y después.
3. Guarda cada frase como **MP3 con el nombre exacto de la columna «Archivo»** (por ejemplo \`nube_01.mp3\`). Mono y 22 050 Hz o más; si no sabes de formatos, cualquier MP3 vale.
4. Copia los archivos en \`public/audio/<idioma>/\` sustituyendo los actuales (los nombres son los mismos). Las carpetas \`breath/\` van dentro de \`breath/\`.
5. Si falta alguno, la app usa el que ya existe: puedes ir sustituyendo poco a poco, por grupos.
6. Cuida el volumen parecido entre frases (la app no lo iguala). Recomendado: normalizar todo a la vez con Audacity (Efecto → Normalizar a −3 dB) o con \`ffmpeg -i in.mp3 -af loudnorm out.mp3\`.

Orden recomendado: primero las gratuitas (edición de prueba), después el pack completo.
`;
/** Frases que ya están grabadas con la voz de Ele (voz-propia/). */
const RECORDED: Record<Lang, RegExp> = { es: /^(botella_0[1-8]|breath\/(in|out|hold))\.mp3$/, en: /^$/ };
let total = 0;
for (const lang of ["es", "en"] as Lang[]) {
  const gs = groups(lang), n = gs.reduce((a, g) => a + g.clips.length, 0);
  total += n;
  md += `\n---\n\n# ${lang === "es" ? "Español" : "English"} — ${n} frases\n`;
  for (const g of gs) {
    md += `\n## ${g.title} ${g.free ? "· gratis (prueba)" : "· pack completo"}\n\n| Archivo | Texto | Nota |\n|---|---|---|\n`;
    for (const c of g.clips) {
      md += `| \`${lang}/${c.file}\` | ${c.text.replaceAll("|", "\\|")} | ${RECORDED[lang].test(c.file) ? "✅ Ya grabado con tu voz" : (c.note ?? "")} |\n`;
      csv.push([lang, c.file, esc(g.title), g.free ? "sí" : "no", esc(c.text)].join(","));
    }
  }
}
md += `\n---\nTotal: ${total} frases (${ACTIVITIES.length} actividades).\n`;
for (const f of ["docs/GUION-VOZ.md", "docs/guion-voz.csv"]) mkdirSync(dirname(f), { recursive: true });
writeFileSync("docs/GUION-VOZ.md", md);
writeFileSync("docs/guion-voz.csv", csv.join("\n") + "\n");
console.log(`Guion generado: ${total} frases.`);
