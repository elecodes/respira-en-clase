import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, hash: string) {
  await page.goto("/"); await page.evaluate(() => { localStorage.clear(); localStorage.setItem("respira-voz", JSON.stringify({ on: false })); });
  await page.goto(`/#${hash}`); await page.reload();
}
function watch(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  return errors;
}

test("La nube: escucha, avanza con la voz apagada, pausa y vuelve a empezar", async ({ page }) => {
  const errors = watch(page);
  await page.clock.install();
  await open(page, "tue:nube");
  await expect(page.getByRole("heading", { name: "La nube" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Escuchar" })).toBeVisible();
  await page.getByRole("button", { name: "Escuchar" }).click();
  await expect(page.locator(".said")).toContainText("Si podemos, nos tumbamos");
  await expect(page.locator(".dot.cur")).toHaveCount(1);
  await page.clock.runFor(20_000);
  await expect(page.locator(".said")).not.toContainText("Si podemos, nos tumbamos");
  await page.getByRole("button", { name: "Pausa" }).click();
  await expect(page.getByRole("button", { name: "Escuchar" })).toBeVisible();
  const frozen = await page.locator(".said").textContent();
  await page.clock.runFor(60_000);
  expect(await page.locator(".said").textContent()).toBe(frozen);
  await page.getByRole("button", { name: "Escuchar" }).click();
  await page.clock.runFor(240_000);
  await expect(page.getByRole("button", { name: "Otra vez" })).toBeVisible();
  await expect(page.locator(".said")).toContainText("Para charlar después");
  expect(errors).toEqual([]);
});

test("De semilla a árbol: pasos, anterior/siguiente y árbol final", async ({ page }) => {
  const errors = watch(page);
  await open(page, "thu:semilla");
  await expect(page.getByRole("heading", { name: "De semilla a árbol" })).toBeVisible();
  await expect(page.getByText("Paso 1 de 8")).toBeVisible();
  await expect(page.getByRole("button", { name: "Anterior" })).toBeDisabled();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.getByText("Paso 2 de 8")).toBeVisible();
  await expect(page.locator(".cue-word")).toHaveText("Muñeca de trapo");
  for (let i = 0; i < 6; i++) await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.getByText("Paso 8 de 8")).toBeVisible();
  await expect(page.getByRole("button", { name: "Siguiente" })).toBeDisabled();
  await expect(page.locator("#sBig")).toHaveCSS("opacity", "1");
  expect(errors).toEqual([]);
});

test("De semilla a árbol: con el viento solo se mueve la copa; las hojas caen, quedan en el suelo y la copa se aclara", async ({ page }) => {
  await open(page, "thu:semilla");
  for (let i = 0; i < 5; i++) await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.getByText("Paso 6 de 8")).toBeVisible();
  await expect(page.locator("#sTree")).toHaveClass(/wind/);
  expect(await page.locator("#sTree").evaluate((e) => getComputedStyle(e).animationName)).toBe("none"); // el árbol entero no se mueve
  expect(await page.locator("#sCrown").evaluate((e) => getComputedStyle(e).animationName)).toBe("sway"); // solo la copa
  await expect(page.locator("#sCrownFull")).toHaveCSS("opacity", "1");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.locator("#sLeaves")).toHaveClass("fall");
  await expect(page.locator("#sCrownThin")).toHaveCSS("opacity", "1");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.locator("#sLeaves")).toHaveClass("fallen"); // las hojas se quedan en el suelo
  await expect(page.locator("#sCrownThin")).toHaveCSS("opacity", "1");
  await page.getByRole("button", { name: "Anterior" }).click(); await page.getByRole("button", { name: "Anterior" }).click();
  await expect(page.locator("#sCrownFull")).toHaveCSS("opacity", "1");
  await expect(page.locator("#sLeaves")).not.toHaveClass(/fall/);
});

test("Yogui dice: nueva orden sin repetir, modo niños y trampa", async ({ page }) => {
  const errors = watch(page);
  await open(page, "fri:yogui");
  await expect(page.getByRole("heading", { name: "Yogui dice" })).toBeVisible();
  await expect(page.locator(".fp")).toHaveText("Pulsa «¡Nueva orden!»");
  const seen: string[] = [];
  for (let i = 0; i < 6; i++) {
    await page.getByRole("button", { name: "¡Nueva orden!" }).click();
    const t = (await page.locator(".fp").textContent()) ?? ""; expect(t).not.toBe(seen.at(-1)); seen.push(t);
  }
  await page.getByRole("button", { name: "Mandan los niños" }).click();
  await expect(page.locator(".pgrid")).toBeVisible();
  await expect(page.getByRole("button", { name: "¡Nueva orden!" })).toBeHidden();
  await expect(page.locator(".pose span").first()).toHaveText("montaña");
  await page.locator(".pose").nth(8).click();
  await expect(page.locator(".fp")).toHaveText("Guerrero dos");
  expect(errors).toEqual([]);
});

test("Amigo de las preocupaciones: susurra, da las gracias y no guarda nada", async ({ page }) => {
  const errors = watch(page);
  await open(page, "wed:piedra");
  await expect(page.getByRole("heading", { name: "Amigo de las preocupaciones" })).toBeVisible();
  await page.getByRole("button", { name: "Susurrar" }).click(); // vacío: no pasa nada
  await expect(page.locator(".say.show")).toHaveCount(0);
  await page.getByPlaceholder("Susurra aquí").fill("<img src=x onerror=alert(1)> examen");
  await page.getByRole("button", { name: "Susurrar" }).click();
  await expect(page.locator(".say.show")).toContainText("Gracias por contármelo");
  await expect(page.locator(".fly")).toContainText("examen");
  await expect(page.locator("img[src='x']")).toHaveCount(0);
  await expect(page.getByPlaceholder("Susurra aquí")).toHaveValue("");
  const stored = await page.evaluate(() => JSON.stringify(localStorage));
  expect(stored).not.toContain("examen");
  expect(errors).toEqual([]);
});

test("cambio de idioma dentro de una lección", async ({ page }) => {
  await open(page, "thu:semilla");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByRole("heading", { name: "From seed to tree" })).toBeVisible();
  await expect(page.getByText("Step 1 of 8")).toBeVisible();
});

test("Yogui dice con trampa: el botón se ve activo y sale alguna orden sin «Yogui dice»", async ({ page }) => {
  const errors = watch(page);
  await open(page, "fri:yogui");
  const trap = page.getByRole("button", { name: /Con trampa/ });
  await expect(trap).toHaveAttribute("aria-pressed", "false");
  await trap.click();
  await expect(trap).toHaveAttribute("aria-pressed", "true");
  let sin = 0, seguidas = 0, maxSeguidas = 0;
  for (let i = 0; i < 12; i++) {
    await page.getByRole("button", { name: "¡Nueva orden!" }).click();
    const quieto = await page.locator(".fcard.nosays").count();
    if (quieto) { sin++; seguidas = 0; await expect(page.locator(".fs")).toContainText("no te muevas"); } else { seguidas++; maxSeguidas = Math.max(maxSeguidas, seguidas); }
  }
  expect(sin).toBeGreaterThan(0);
  expect(maxSeguidas).toBeLessThanOrEqual(3);
  await trap.click(); // desactivada: siempre «Yogui dice»
  for (let i = 0; i < 6; i++) { await page.getByRole("button", { name: "¡Nueva orden!" }).click(); await expect(page.locator(".fcard.nosays")).toHaveCount(0); }
  expect(errors).toEqual([]);
});

test("la velocidad de la voz de la app se puede cambiar y se aplica al audio", async ({ page }) => {
  const errors = watch(page);
  await page.addInitScript(() => {
    const w = window as unknown as { __rates: number[] };
    w.__rates = [];
    const orig = AudioContext.prototype.createBufferSource;
    AudioContext.prototype.createBufferSource = function (this: AudioContext) {
      const s = orig.call(this);
      const start = s.start.bind(s);
      s.start = (...a: Parameters<AudioBufferSourceNode["start"]>) => { w.__rates.push(s.playbackRate.value); start(...a); };
      return s;
    };
  });
  await page.goto("/"); await page.evaluate(() => localStorage.clear());
  await page.goto("/#fri:yogui"); await page.reload();
  const slider = page.getByLabel("Velocidad");
  await expect(slider).toBeEnabled();
  await slider.fill("1.3");
  await expect(page.locator("output[for=voiceRate]")).toHaveText("1.3×");
  await page.getByRole("button", { name: "Mandan los niños" }).click();
  await page.locator(".pose").nth(2).click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __rates: number[] }).__rates.at(-1))).toBeCloseTo(1.3, 3);
  await page.reload();
  await expect(page.getByLabel("Velocidad")).toHaveValue("1.3");
  expect(errors).toEqual([]);
});

test("Yogui dice: última ronda tranquila opcional, con sus cuatro pasos, y vuelta al juego", async ({ page }) => {
  await page.goto("/"); await page.evaluate(() => localStorage.clear());
  await open(page, "fri:yogui");
  await page.getByRole("button", { name: "Una última ronda tranquila" }).click();
  await expect(page.locator(".fcard .fp")).toContainText("sin trampas");
  await expect(page.locator(".fcard .fs")).toHaveText("Paso 1 de 4");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.locator(".fcard .fp")).toHaveText("Abre los brazos como una estrella.");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.locator(".fcard .fp")).toContainText("como un árbol");
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.locator(".fcard .fp")).toContainText("piedrita amiga");
  await expect(page.locator(".fcard .fp")).toContainText("o imagina que lo tienes");
  await page.getByRole("button", { name: "Terminar" }).click();
  await expect(page.getByRole("button", { name: "¡Nueva orden!" })).toBeVisible();
  await page.getByRole("button", { name: "Una última ronda tranquila" }).click();
  await page.getByRole("button", { name: "Volver al juego" }).click();
  await expect(page.getByRole("button", { name: "Manda Yogui" })).toBeVisible();
});
