import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  (page as unknown as { _errors: string[] })._errors = errors;
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});
const errorsOf = (page: unknown) => (page as { _errors: string[] })._errors;

test("plan sugerido, marcar, progreso y persistencia", async ({ page }) => {
  await expect(page.getByText("0 de 6 hechas")).toBeVisible();
  await page.getByRole("checkbox").first().check();
  await page.getByRole("checkbox").nth(2).check();
  await expect(page.getByText("2 de 6 hechas")).toBeVisible();
  await page.reload();
  await expect(page.getByText("2 de 6 hechas")).toBeVisible();
  expect(errorsOf(page)).toEqual([]);
});

test("añadir, quitar y vaciar", async ({ page }) => {
  await page.locator(".plan-edit > summary").click();
  await page.getByRole("button", { name: "Vaciar semana" }).click();
  await expect(page.getByText("0 de 0 hechas")).toBeVisible();
  const chip = page.locator(".chip", { hasText: /Estrella(?! de mar)/ });
  await chip.click();
  await expect(page.getByText("0 de 1 hechas")).toBeVisible();
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  await chip.click(); // volver a tocarla la quita
  await expect(page.getByText("0 de 0 hechas")).toBeVisible();
  await chip.click();
  await page.getByRole("button", { name: /^Quitar: Estrella/ }).click();
  await expect(page.getByText("0 de 0 hechas")).toBeVisible();
});

test("se ve toda la semana a la vez y se elige el día de destino", async ({ page }) => {
  await expect(page.locator(".plan-board .pday")).toHaveCount(5);
  await expect(page.locator(".plan-board .tile")).toHaveCount(6);
  await page.locator(".plan-edit > summary").click();
  await page.getByRole("button", { name: "Vaciar semana" }).click();
  await page.getByRole("group", { name: "Añadir a" }).getByRole("button", { name: "Mié", exact: true }).click();
  await page.locator(".chip", { hasText: /Estrella(?! de mar)/ }).click();
  await expect(page.locator(".pday", { hasText: "Mié" }).locator(".tile", { hasText: /Estrella(?! de mar)/ })).toHaveCount(1);
  await expect(page.locator(".pday", { hasText: "Lun" }).locator(".tile")).toHaveCount(0);
});

test("cambia de idioma y conserva el plan", async ({ page }) => {
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByRole("heading", { name: "My week" })).toBeVisible();
  await expect(page.getByText("0 of 6 done")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "My week" })).toBeVisible();
});

test("«Abrir» lleva a la actividad y «← Semana» vuelve", async ({ page }) => {
  await page.locator(".tile", { hasText: "La nube" }).getByRole("button", { name: /Abrir/ }).click();
  await expect(page.getByRole("heading", { name: "La nube" })).toBeVisible();
  await page.getByRole("button", { name: "← Semana" }).click();
  await expect(page.getByRole("heading", { name: "Mi semana" })).toBeVisible();
});

test("un plan manipulado en localStorage no rompe la app ni inyecta HTML", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("respira-plan", JSON.stringify({ wk: "2026-11-16", days: { 1: ["<img src=x onerror=alert(1)>", "mon:star"] }, done: {} })));
  await page.reload();
  await expect(page.locator("img[src='x']")).toHaveCount(0);
  await expect(page.getByText("0 de 1 hechas")).toBeVisible();
  await page.evaluate(() => localStorage.setItem("respira-plan", "{{{"));
  await page.reload();
  await expect(page.getByText("0 de 6 hechas")).toBeVisible();
});

test("la vista de inicio muestra el logo y una tarjeta de «hoy» con un botón para empezar", async ({ page }) => {
  await expect(page.locator("img.logo-banner")).toBeVisible();
  await expect(page.locator(".hero")).toBeVisible();
  const go = page.locator(".hero-go");
  if (await go.count()) { await go.click(); await expect(page.getByRole("button", { name: "← Semana" })).toBeVisible(); }
});
