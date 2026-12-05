import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const watch = (page: Page) => { const e: string[] = []; page.on("pageerror", (x) => e.push(x.message)); return e; };
async function fresh(page: Page, hash = "") {
  await page.goto("/"); await page.evaluate(() => { localStorage.clear(); localStorage.setItem("respira-voz", JSON.stringify({ on: false })); });
  await page.goto(`/${hash}`); await page.reload(); await page.waitForSelector("h1");
}

test("la semana por defecto trae las 5 gratuitas y un aviso de versión de prueba", async ({ page }) => {
  const errors = watch(page);
  await fresh(page);
  await expect(page.locator(".trial-banner")).toContainText("Versión de prueba");
  await expect(page.locator(".trial-banner")).toContainText("5 actividades gratis");
  await expect(page.locator(".plan-board .tile")).toHaveCount(5);
  await expect(page.locator(".plan-board .tile", { hasText: "🔒" })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("las actividades del pack se ven con candado y no se añaden: abren la pantalla de desbloqueo", async ({ page }) => {
  await fresh(page);
  await page.locator(".plan-edit > summary").click();
  const chip = page.locator(".chip", { hasText: "León" });
  await expect(chip).toContainText("🔒");
  await chip.click();
  await expect(page.getByRole("heading", { name: /León/ })).toBeVisible();
  await expect(page.getByText("forma parte del pack completo")).toBeVisible();
  await expect(page.getByText("El pack completo estará disponible pronto.")).toBeVisible(); // sin enlace de compra configurado
  await page.getByRole("button", { name: "← Semana" }).click();
  await expect(page.locator(".plan-board .tile")).toHaveCount(5);
});

test("un enlace directo a una actividad bloqueada no la abre", async ({ page }) => {
  await fresh(page, "#thu:mariposa");
  await expect(page.getByText("forma parte del pack completo")).toBeVisible();
  await expect(page.getByText("Paso 1 de 11")).toHaveCount(0);
});

test("las gratuitas funcionan igual (Estrella, La nube, Yogui dice)", async ({ page }) => {
  for (const [hash, name] of [["#mon:star", "Estrella"], ["#tue:nube", "La nube"], ["#fri:yogui", "Yogui dice"]]) {
    await fresh(page, hash);
    await expect(page.getByRole("heading", { name })).toBeVisible();
  }
});

test("un plan guardado con actividades del pack las muestra con candado", async ({ page }) => {
  await page.addInitScript(() => { const d = new Date(); const day = (d.getDay() + 6) % 7; d.setDate(d.getDate() - day); localStorage.setItem("respira-plan", JSON.stringify({ wk: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, days: { 1: ["mon:lion"], 2: [], 3: [], 4: [], 5: [] }, done: {} })); });
  await page.goto("/");
  await expect(page.locator(".tile", { hasText: "León" })).toContainText("🔒");
  await page.locator(".tile", { hasText: "León" }).getByRole("button", { name: /Abrir/ }).click();
  await expect(page.getByText("forma parte del pack completo")).toBeVisible();
});

test("el inglés también", async ({ page }) => {
  await fresh(page, "#mon:lion");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByText("is part of the full pack.")).toBeVisible();
});

for (const scheme of ["light", "dark"] as const) {
  test(`accesibilidad (${scheme}): panel de prueba y pantalla de desbloqueo`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
    for (const hash of ["", "#mon:lion"]) {
      await fresh(page, hash);
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
    }
  });
}
