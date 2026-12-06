import type { Lang } from "../data/i18n";

/** Clips de voz: `audio/<lang>/breath/<clip>.mp3` (ADR-0006). Sustituir un archivo = cambiar de voz. */
export const BREATH_CLIPS: readonly string[] = [
  "in", "out", "hold", "n2", "n3", "n4", "n5", "n6", "n7", "n8", "n9", "n10",
  "m0_0", "m0_1", "m0_2", "m0_3", "m1_0", "m1_1", "m1_2", "m1_3",
];
export const clipUrl = (lang: Lang, clip: string): string => `audio/${lang}/breath/${clip}.mp3`;

/** `rate`: velocidad de la voz del dispositivo. `appRate`: velocidad de la voz de la app (los archivos de audio; 1 = normal). */
export interface SpeechOptions {
  lang: Lang; rate: number; appRate?: number; voiceName: string;
  /** Relajaciones guiadas: suaviza la voz de los archivos (graves cálidos, sibilantes apagadas, compresión suave, un poco de eco y entrada/salida con fundido). */
  soft?: boolean;
}

export interface Audio {
  /** Debe llamarse desde un gesto del usuario (el navegador bloquea el audio antes). */
  unlock(): void;
  preload(lang: Lang): void;
  /** Dice un clip. Si no está disponible o se eligió una voz del dispositivo, usa la síntesis del dispositivo con `text`. */
  say(clip: string, text: string, o: SpeechOptions): void;
  ringBell(): void;
  /**
   * Narra una frase larga (archivo `audio/<lang>/<id>.mp3`) y llama a `done` al acabar.
   * Con la voz apagada o sin audio, `done` se llama tras una duración estimada, para que la lección avance igual.
   */
  narrate(id: string, text: string, o: SpeechOptions & { on: boolean }, done: () => void): void;
  stopNarration(): void;
  silence(): void;
  deviceVoices(lang: Lang): SpeechSynthesisVoice[];
  readonly available: boolean;
}

export function createAudio(): Audio {
  const SYN = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window ? window.speechSynthesis : null;
  let ctx: AudioContext | null = null;
  const buffers = new Map<string, AudioBuffer>();
  let current: AudioBufferSourceNode | null = null;
  let bell: { gain: GainNode; osc: OscillatorNode[] } | null = null;

  const context = (): AudioContext | null => {
    if (ctx) return ctx;
    try { const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext; if (AC) ctx = new AC(); } catch { ctx = null; }
    return ctx;
  };
  const pending = new Map<string, Promise<AudioBuffer | null>>();
  let sayTok = 0;
  const load = (lang: Lang, clip: string): Promise<AudioBuffer | null> => {
    const key = `${lang}/${clip}`, c = context();
    const have = buffers.get(key);
    if (have) return Promise.resolve(have);
    if (!c) return Promise.resolve(null);
    let p = pending.get(key);
    if (!p) {
      p = fetch(clipUrl(lang, clip)).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
        .then((ab) => c.decodeAudioData(ab)).then((b) => { buffers.set(key, b); return b; }).catch(() => null).finally(() => pending.delete(key));
      pending.set(key, p);
    }
    return p;
  };
  const stopClip = (): void => { sayTok++; try { current?.stop(); } catch { /* ya parado */ } current = null; };
  const stopBell = (): void => {
    if (!bell || !ctx) return;
    try { const n = ctx.currentTime; bell.gain.gain.cancelScheduledValues(n); bell.gain.gain.setValueAtTime(bell.gain.gain.value, n); bell.gain.gain.linearRampToValueAtTime(0, n + 0.15); bell.osc.forEach((o) => o.stop(n + 0.2)); } catch { /* ya parado */ }
    bell = null;
  };

  const fileBuf = new Map<string, Promise<AudioBuffer>>();
  const narr = { token: 0, src: null as AudioBufferSourceNode | null, timer: 0 as ReturnType<typeof setTimeout> | 0 };
  const loadFile = (url: string): Promise<AudioBuffer> => {
    const c = context();
    if (!c) return Promise.reject(new Error("sin audio"));
    let p = fileBuf.get(url);
    if (!p) {
      p = fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status))))).then((ab) => c.decodeAudioData(ab));
      fileBuf.set(url, p); p.catch(() => fileBuf.delete(url));
    }
    return p;
  };
  /** Respuesta al impulso de una sala pequeña y cálida: ruido que se apaga rápido (sin archivos ni coste). */
  let room: AudioBuffer | null = null;
  const roomIr = (c: AudioContext): AudioBuffer => {
    if (room) return room;
    const len = Math.floor(c.sampleRate * 0.7), b = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    room = b; return b;
  };
  /** Cadena «voz suave»: devuelve el nodo de entrada; la salida va al destino. */
  const softChain = (c: AudioContext, dur: number): AudioNode => {
    const input = c.createGain(), low = c.createBiquadFilter(), high = c.createBiquadFilter(), comp = c.createDynamicsCompressor(), out = c.createGain();
    low.type = "lowshelf"; low.frequency.value = 220; low.gain.value = 3;
    high.type = "highshelf"; high.frequency.value = 5500; high.gain.value = -5;
    comp.threshold.value = -24; comp.knee.value = 24; comp.ratio.value = 2.5; comp.attack.value = 0.02; comp.release.value = 0.3;
    input.connect(low); low.connect(high); high.connect(comp); comp.connect(out);
    const conv = c.createConvolver(), wet = c.createGain();
    conv.buffer = roomIr(c); wet.gain.value = 0.14;
    comp.connect(conv); conv.connect(wet); wet.connect(out);
    const n = c.currentTime;
    out.gain.setValueAtTime(0, n); out.gain.linearRampToValueAtTime(1, n + 0.12);
    out.gain.setValueAtTime(1, n + Math.max(0.2, dur - 0.25)); out.gain.linearRampToValueAtTime(0, n + dur);
    out.connect(c.destination);
    return input;
  };
  const narrStop = (): void => {
    narr.token++;
    try { if (narr.src) { narr.src.onended = null; narr.src.stop(); } } catch { /* ya parado */ }
    narr.src = null;
    if (narr.timer) clearTimeout(narr.timer);
    narr.timer = 0;
    try { SYN?.cancel(); } catch { /* nada */ }
  };

  return {
    available: SYN !== null || typeof AudioContext !== "undefined",
    unlock() { const c = context(); if (c?.state === "suspended") void c.resume(); },
    preload(lang) { BREATH_CLIPS.forEach((c) => { void load(lang, c); }); },
    say(clip, text, o) {
      const useApp = o.voiceName === "" || !SYN;
      const device = (): void => {
        if (!SYN) return;
        try {
          SYN.cancel();
          const u = new SpeechSynthesisUtterance(text);
          const v = SYN.getVoices().find((x) => x.name === o.voiceName && x.lang.toLowerCase().startsWith(o.lang));
          if (v) { u.voice = v; u.lang = v.lang; } else u.lang = o.lang === "es" ? "es-ES" : "en-GB";
          u.rate = o.rate; SYN.speak(u);
        } catch { /* sin voz */ }
      };
      const play = (buf: AudioBuffer): boolean => {
        if (!ctx) return false;
        stopClip();
        try { const s = ctx.createBufferSource(); s.buffer = buf; s.playbackRate.value = o.appRate ?? 1; s.connect(ctx.destination); s.start(0); current = s; return true; } catch { return false; }
      };
      if (!useApp) { device(); return; }
      const buf = buffers.get(`${o.lang}/${clip}`);
      if (buf && play(buf)) return;
      // El clip aún se está cargando (pasa en la primera pulsación): se espera un poco en vez de empezar con la voz del dispositivo.
      const tk = ++sayTok;
      void Promise.race([load(o.lang, clip), new Promise<null>((r) => setTimeout(() => r(null), 2500))]).then((b) => {
        if (tk !== sayTok) return;
        if (b && play(b)) return;
        device();
      });
    },
    ringBell() {
      const c = context(); if (!c) return;
      stopBell();
      try {
        if (c.state === "suspended") void c.resume();
        const n = c.currentTime + 0.02, g = c.createGain(), osc: OscillatorNode[] = [];
        g.gain.value = 0.5; g.connect(c.destination);
        // Campana sintetizada: parciales inarmónicos con decaimiento exponencial.
        for (const [mult, amp, dur] of [[1, 1, 15], [2.76, 0.55, 9], [5.4, 0.32, 5], [8.93, 0.18, 3]] as const) {
          const o = c.createOscillator(), e = c.createGain();
          o.type = "sine"; o.frequency.value = 392 * mult;
          e.gain.setValueAtTime(0.0001, n); e.gain.linearRampToValueAtTime(0.35 * amp, n + 0.006); e.gain.exponentialRampToValueAtTime(0.0001, n + dur);
          o.connect(e); e.connect(g); o.start(n); o.stop(n + dur + 0.1); osc.push(o);
        }
        bell = { gain: g, osc };
      } catch { /* sin audio */ }
    },
    narrate(id, text, o, done) {
      narrStop();
      const tk = narr.token, fin = () => { if (tk === narr.token) { narr.src = null; done(); } };
      const estimate = Math.max(1500, text.length * 65);
      if (!o.on) { narr.timer = setTimeout(fin, estimate); return; }
      const viaDevice = () => {
        if (!SYN) { narr.timer = setTimeout(fin, estimate); return; }
        try {
          const u = new SpeechSynthesisUtterance(text);
          const v = SYN.getVoices().find((x) => x.name === o.voiceName && x.lang.toLowerCase().startsWith(o.lang));
          if (v) { u.voice = v; u.lang = v.lang; } else u.lang = o.lang === "es" ? "es-ES" : "en-GB";
          u.rate = o.rate; u.onend = fin; u.onerror = fin; SYN.speak(u);
          narr.timer = setTimeout(fin, estimate * 2.5 + 3000); // por si el navegador no avisa del final
        } catch { narr.timer = setTimeout(fin, estimate); }
      };
      if (o.voiceName !== "" && SYN) { viaDevice(); return; }
      const c = context();
      if (!c) { viaDevice(); return; }
      loadFile(`audio/${o.lang}/${id}.mp3`).then((buf) => {
        if (tk !== narr.token) return;
        if (c.state === "suspended") void c.resume();
        const src = c.createBufferSource();
        const rate = (o.appRate ?? 1) * (o.soft ? 0.97 : 1);
        src.buffer = buf; src.playbackRate.value = rate;
        // Con la cola del eco el audio dura un poco más: el final del fundido se cuenta sobre la voz.
        src.connect(o.soft ? softChain(c, buf.duration / rate) : c.destination); src.onended = fin; src.start(0); narr.src = src;
      }).catch(() => { if (tk === narr.token) viaDevice(); });
    },
    stopNarration: narrStop,
    silence() { stopBell(); stopClip(); narrStop(); },
    deviceVoices(lang) { return SYN ? SYN.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang)) : []; },
  };
}
