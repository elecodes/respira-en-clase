import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => { await page.goto("/"); await page.evaluate(() => localStorage.clear()); await page.reload(); });

async function openStar(page: import("@playwright/test").Page) {
  await page.locator(".plan-edit > summary").click();
  await page.locator(".chip", { hasText: /Estrella(?! de mar)/ }).click();
  await page.locator(".tile", { hasText: /Estrella(?! de mar)/ }).getByRole("button", { name: /Abrir/ }).click();
}

test("la estrella se abre desde el plan y vuelve", async ({ page }) => {
  await openStar(page);
  await expect(page.getByRole("heading", { name: "Estrella" })).toBeVisible();
  await expect(page.getByText("Pulsa «Empezar»")).toBeVisible();
  await page.getByRole("button", { name: "← Semana" }).click();
  await expect(page.getByRole("heading", { name: "Mi semana" })).toBeVisible();
});

test("empezar, inhalar, parar y reiniciar", async ({ page }) => {
  await openStar(page);
  await page.getByRole("button", { name: "Empezar" }).click();
  await expect(page.locator(".cue-word")).toHaveText("Inhala");
  await expect(page.locator(".cue-count")).toHaveText(/^[1-4]$/);
  await expect(page.getByText("Punta 1 de 5")).toBeVisible();
  await page.getByRole("button", { name: "Parar" }).click();
  await expect(page.getByRole("button", { name: "Seguir" })).toBeVisible();
  await page.getByRole("button", { name: "Reiniciar" }).click();
  await expect(page.locator(".cue-word")).toHaveText("Listo");
  await expect(page.getByRole("button", { name: "Empezar" })).toBeVisible();
});

test("cambia a exhalar a los 4 segundos y el idioma no pierde la sesión", async ({ page }) => {
  await openStar(page);
  await page.getByRole("button", { name: "Empezar" }).click();
  await expect(page.locator(".cue-word")).toHaveText("Exhala", { timeout: 6000 });
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.locator(".cue-word")).toHaveText("Breathe out");
  await expect(page.getByRole("button", { name: "Stop" })).toBeVisible();
});

test("ajustar segundos", async ({ page }) => {
  await openStar(page);
  await page.getByRole("button", { name: "+" }).first().click();
  await expect(page.locator("#sv-star-in")).toHaveText("5 s");
  await page.getByRole("button", { name: "−" }).first().click();
  await page.getByRole("button", { name: "−" }).first().click();
  await expect(page.locator("#sv-star-in")).toHaveText("3 s");
});

test("enlace directo con hash y sin errores de consola", async ({ page }) => {
  const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message)); page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("/#mon:star"); await page.reload();
  await expect(page.getByRole("heading", { name: "Estrella" })).toBeVisible();
  await page.getByRole("button", { name: "Empezar" }).click();
  await page.waitForTimeout(1200);
  expect(errors).toEqual([]);
});

test("la primera inhalación espera a tu voz grabada y no empieza con la voz del dispositivo", async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { __spoke: number; __played: number };
    w.__spoke = 0; w.__played = 0;
    const speak = window.speechSynthesis?.speak?.bind(window.speechSynthesis);
    if (speak) window.speechSynthesis.speak = (u) => { w.__spoke++; speak(u); };
    const st = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...a) { w.__played++; return st.apply(this, a as never); };
  });
  await page.route("**/audio/es/breath/*.mp3", async (route) => { await new Promise((r) => setTimeout(r, 900)); await route.continue(); });
  await page.reload();
  await openStar(page);
  await page.getByRole("button", { name: /Empezar/ }).click();
  await page.waitForTimeout(2200);
  const r = await page.evaluate(() => { const w = window as unknown as { __spoke: number; __played: number }; return { spoke: w.__spoke, played: w.__played }; });
  expect(r.spoke).toBe(0);
  expect(r.played).toBeGreaterThan(0);
});
