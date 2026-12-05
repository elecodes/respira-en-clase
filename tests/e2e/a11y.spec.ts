import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const ROUTES: [string, string][] = [
  ["plan", "/"],
  ...["star", "square", "flower", "balloon", "lion", "rainbow", "fingers", "wings", "count", "bell", "mantra"].map((k): [string, string] => [`mon:${k}`, `/#mon:${k}`]),
  ["tue:nube", "/#tue:nube"], ["wed:piedra", "/#wed:piedra"], ["thu:semilla", "/#thu:semilla"], ["fri:yogui", "/#fri:yogui"],
  ...["tue:tensa", "tue:tesoro", "tue:estrella", "tue:globo", "tue:ciclo", "fri:nombre", "fri:drum", "thu:lluvia", "thu:saludoluna", "thu:sabor", "wed:escucha", "wed:palma", "wed:sentidos", "wed:felices", "fri:poderes", "fri:pelota", "fri:compra", "fri:obstaculos", "fri:stop", "tue:casa", "wed:botella", "wed:gratitud", "thu:mariposa", "thu:barco", "fri:semaforo", "fri:viento"].map((k): [string, string] => [k, `/#${k}`]),
];

async function go(page: Page, url: string) {
  await page.goto("/"); await page.evaluate(() => { localStorage.clear(); localStorage.setItem("respira-voz", JSON.stringify({ on: false })); });
  await page.goto(url); await page.reload();
  await page.waitForSelector("h1");
}

for (const scheme of ["light", "dark"] as const) {
  for (const [name, url] of ROUTES) {
    test(`axe (${scheme}): ${name}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      await go(page, url);
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")} (${v.help})`)).toEqual([]);
    });
  }
}

test("axe: modo niños de Yogui dice y mantra en marcha", async ({ page }) => {
  await go(page, "/#fri:yogui");
  await page.getByRole("button", { name: "Mandan los niños" }).click();
  expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze()).violations).toEqual([]);
  await go(page, "/#mon:mantra");
  await page.getByRole("button", { name: "Empezar" }).click();
  expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze()).violations).toEqual([]);
});

test("teclado: marcar una actividad no pierde el foco", async ({ page }) => {
  await go(page, "/");
  const cb = page.getByRole("checkbox").first();
  await cb.focus(); await page.keyboard.press("Space");
  await expect(page.getByText("1 de 6 hechas")).toBeVisible();
  await expect(page.locator(":focus")).toHaveAttribute("data-fk", /^cb:/);
  await page.keyboard.press("Space");
  await expect(page.getByText("0 de 6 hechas")).toBeVisible();
  await expect(page.locator(":focus")).toHaveAttribute("data-fk", /^cb:/);
});

test("teclado: al abrir una actividad el foco va al título y al volver también", async ({ page }) => {
  await go(page, "/");
  await page.locator(".tile", { hasText: "La nube" }).getByRole("button", { name: /Abrir/ }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "La nube" })).toBeFocused();
  await page.getByRole("button", { name: "← Semana" }).focus(); await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Mi semana" })).toBeFocused();
});

test("la barra de progreso tiene nombre y valor", async ({ page }) => {
  await go(page, "/");
  const bar = page.getByRole("progressbar");
  await expect(bar).toHaveAttribute("aria-label", "0 de 6 hechas");
  await expect(bar).toHaveAttribute("aria-valuenow", "0");
});

test("todo se puede usar con teclado: se llega a Empezar con Tab y funciona con Enter", async ({ page }) => {
  await go(page, "/#mon:star");
  for (let i = 0; i < 12 && !(await page.getByRole("button", { name: "Empezar" }).evaluate((e) => e === document.activeElement)); i++) await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Empezar" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".cue-word")).toHaveText("Inhala");
});
