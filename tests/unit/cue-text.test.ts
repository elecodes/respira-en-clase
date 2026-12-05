import { describe, expect, it } from "vitest";
import { messages } from "../../src/data/i18n";
import { newSession, pause, start, view } from "../../src/domain/session";
import { cueText } from "../../src/ui/cue-text";

const es = messages("es"), en = messages("en");
const at = (kind: Parameters<typeof newSession>[0], ms: number) => view(start(newSession(kind), 0), ms);
const o = { showTime: false, mantraIx: 0 };

describe("textos de la sesión", () => {
  it("sin empezar: Listo y la instrucción", () => {
    expect(cueText("star", view(newSession("star"), 0), es, o)).toEqual({ word: "Listo", count: "", counter: es.breath.idle });
  });
  it("respiración normal: palabra, cuenta atrás y contador", () => {
    expect(cueText("rainbow", at("rainbow", 100), es, o)).toEqual({ word: "Inhala", count: "4", counter: "Color 1 de 7: rojo" });
    expect(cueText("fingers", at("fingers", 10_100), en, o).counter).toBe("Finger 2 of 5: index");
  });
  it("león: «¡Roarrr!» al exhalar", () => { expect(cueText("lion", at("lion", 5000), es, o).word).toBe("¡Roarrr!"); });
  it("contando: oculta o muestra el tiempo y al acabar pregunta", () => {
    expect(cueText("count", at("count", 10_000), es, o).count).toBe("");
    expect(cueText("count", at("count", 10_000), es, { ...o, showTime: true }).count).toBe("50");
    expect(cueText("count", at("count", 61_000), es, { ...o, showTime: true })).toMatchObject({ word: "¡Tiempo!", count: "", counter: es.breath.countAsk });
  });
  it("campana: escucha, y al acabar «Silencio»", () => {
    expect(cueText("bell", at("bell", 5000), es, o).word).toBe("Escucha el sonido…");
    expect(cueText("bell", at("bell", 17_000), es, o)).toMatchObject({ word: "Silencio", counter: es.breath.bellAsk });
  });
  it("mantra: frase entera en reposo, sílabas al inhalar y felicitación al terminar", () => {
    expect(cueText("mantra", view(newSession("mantra"), 0), es, o)).toEqual({ word: "La paz empieza conmigo", count: "", counter: "Repetición 1 de 10" });
    expect(cueText("mantra", at("mantra", 100), es, o).word).toBe("La paz");
    expect(cueText("mantra", at("mantra", 3700), es, o).word).toBe("migo");
    expect(cueText("mantra", at("mantra", 5000), es, o).word).toBe("La paz empieza conmigo");
    expect(cueText("mantra", at("mantra", 65_000), es, o)).toMatchObject({ word: "¡Bien hecho!", counter: es.breath.mantraEnd });
    expect(cueText("mantra", at("mantra", 100), en, { ...o, mantraIx: 1 }).word).toBe("I");
  });
  it("una sesión en pausa conserva el texto", () => {
    const s = pause(start(newSession("star"), 0), 2000);
    expect(cueText("star", view(s, 999_999), es, o).count).toBe("2");
  });
});
