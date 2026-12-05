import { expect, test } from "@playwright/test";

const KINDS: [string, string, string, RegExp | null][] = [
  ["star", "Estrella", "Inhala", /Punta 1 de 5/],
  ["square", "Cuadrado", "Inhala", /Respiración 1/],
  ["flower", "Flor", "Inhala", /Flor 1 \(mínimo 3\)/],
  ["balloon", "Globo", "Inhala", /Respiración 1/],
  ["rainbow", "Arco iris", "Inhala", /Color 1 de 7: rojo/],
  ["lion", "León", "Inhala", /Rugido 1/],
  ["fingers", "Dedos", "Inhala", /Dedo 1 de 5: pulgar/],
  ["wings", "Alas", "Inhala", /Aleteo 1/],
  ["bell", "Campana", "Escucha el sonido…", /Cuando dejes de oírlo/],
  ["count", "Contando", "Cuenta en silencio de 60 a 0", null],
  ["mantra", "Mantra", "La paz", /Repetición 1 de 10/],
];

for (const [id, name, firstWord, counter] of KINDS) {
  test(`${name}: abre por enlace, respira y no da errores`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    await page.goto("/"); await page.evaluate(() => localStorage.clear());
    await page.goto(`/#mon:${id}`); await page.reload();
    await expect(page.getByRole("heading", { name })).toBeVisible();
    await expect(page.locator("svg[aria-hidden]")).toBeVisible();
    await page.getByRole("button", { name: "Empezar" }).click();
    await expect(page.locator(".cue-word")).toHaveText(firstWord);
    if (counter) await expect(page.getByText(counter)).toBeVisible();
    await page.waitForTimeout(800);
    await page.getByRole("button", { name: "Parar" }).click();
    expect(errors).toEqual([]);
  });
}

test("león: ruge al exhalar", async ({ page }) => {
  await page.goto("/#mon:lion"); await page.reload();
  await page.getByRole("button", { name: "Empezar" }).click();
  await expect(page.locator(".cue-word")).toHaveText("¡Roarrr!", { timeout: 6000 });
});

test("cuadrado: las pausas existen (inhala → pausa → exhala → pausa)", async ({ page }) => {
  await page.goto("/#mon:square"); await page.reload();
  await page.getByRole("button", { name: "Empezar" }).click();
  await expect(page.locator(".cue-word")).toHaveText("Pausa", { timeout: 6000 });
});

test("mantra: sílabas en pantalla y cambio de mantra", async ({ page }) => {
  await page.goto("/#mon:mantra"); await page.reload();
  await expect(page.locator(".cue-word")).toHaveText("La paz empieza conmigo");
  await expect(page.locator(".touchfig")).toContainText("yema del pulgar");
  await expect(page.locator(".touchfig img")).toHaveJSProperty("complete", true);
  await page.getByRole("button", { name: "Empezar" }).click();
  await expect(page.locator(".cue-word")).toHaveText("La paz");
  await page.getByRole("button", { name: /Otro mantra/ }).click();
  await expect(page.locator(".cue-word")).toHaveText("Doy gracias hoy");
});

test("contando: ver y ocultar el tiempo", async ({ page }) => {
  await page.goto("/#mon:count"); await page.reload();
  await page.getByRole("button", { name: "Empezar" }).click();
  await expect(page.locator(".cue-count")).toHaveText("");
  await page.getByRole("button", { name: "Ver el tiempo" }).click();
  await expect(page.locator(".cue-count")).toHaveText(/^\d+$/);
  await page.getByRole("button", { name: "Ocultar el tiempo" }).click();
  await expect(page.locator(".cue-count")).toHaveText("");
});

test("campana: termina sola tras unos segundos ajustados y pregunta", async ({ page }) => {
  await page.clock.install();
  await page.goto("/#mon:bell"); await page.reload();
  await page.getByRole("button", { name: "Empezar" }).click();
  await expect(page.locator(".cue-word")).toHaveText("Escucha el sonido…");
  await page.clock.fastForward(17_000);
  await expect(page.locator(".cue-word")).toHaveText("Silencio");
  await expect(page.getByRole("button", { name: "Empezar" })).toBeVisible();
});

test("la voz se puede apagar y se recuerda", async ({ page }) => {
  await page.goto("/"); await page.evaluate(() => localStorage.clear());
  await page.goto("/#mon:star"); await page.reload();
  await page.getByRole("button", { name: "Voz activada" }).click();
  await expect(page.getByRole("button", { name: "Voz desactivada" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "Voz desactivada" })).toBeVisible();
});
