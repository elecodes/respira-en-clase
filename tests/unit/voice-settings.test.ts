import { describe, expect, it } from "vitest";
import { BREATH_CLIPS } from "../../src/infra/audio";
import { DEFAULT_VOICE, parseVoice } from "../../src/infra/voice-settings";
import { existsSync } from "node:fs";

describe("ajustes de voz", () => {
  it("valores por defecto ante basura", () => {
    for (const r of [null, "", "{", "[]", "null", "x".repeat(3000)]) expect(parseVoice(r)).toEqual(DEFAULT_VOICE);
  });
  it("acota la velocidad y limpia nombres", () => {
    expect(parseVoice('{"rate":99}').rate).toBe(1.5); expect(parseVoice('{"rate":-3}').rate).toBe(0.5); expect(parseVoice('{"rate":"x"}').rate).toBe(0.9);
    expect(parseVoice('{"appRate":9}').appRate).toBe(1.3); expect(parseVoice('{"appRate":0}').appRate).toBe(0.7); expect(parseVoice('{"appRate":"x"}').appRate).toBe(1);
    expect(parseVoice('{"names":{"es":5,"en":"Voz"}}').names).toEqual({ es: "", en: "Voz" });
  });
  it("lee el formato del prototipo", () => {
    expect(parseVoice('{"on":false,"count":true,"rate":0.8,"names":{"es":"","en":""}}')).toEqual({ on: false, count: true, rate: 0.8, appRate: 1, names: { es: "", en: "" } });
  });
});

describe("clips de voz", () => {
  it("existe un mp3 por clip e idioma", () => {
    for (const l of ["es", "en"]) for (const c of BREATH_CLIPS) expect(existsSync(`public/audio/${l}/breath/${c}.mp3`), `${l}/${c}`).toBe(true);
  });
});
