import { expect, test, type Page } from "@playwright/test";

const watch = (page: Page) => { const e: string[] = []; page.on("pageerror", (x) => e.push(x.message)); page.on("console", (m) => { if (m.type() === "error") e.push(m.text()); }); return e; };
async function open(page: Page, route: string) {
  await page.goto("/"); await page.evaluate(() => { localStorage.clear(); localStorage.setItem("respira-voz", JSON.stringify({ on: false })); });
  await page.goto(`/#${route}`); await page.reload(); await page.waitForSelector("h1");
}

const GUIDED: [string, string, number][] = [
  ["tue:tensa", "Tensa y Relaja", 8], ["tue:tesoro", "El Tesoro", 8], ["tue:estrella", "La estrella de mar", 6], ["tue:globo", "El globo rojo", 12], ["tue:ciclo", "Ciclo de vida de la mariposa", 9], ["fri:nombre", "Mi nombre", 5], ["fri:drum", "Drum drum", 4], ["thu:lluvia", "Lluvia", 11], ["thu:saludoluna", "Saludo a la Luna", 16], ["thu:sabor", "El sabor de la Luna", 9], ["wed:escucha", "Escucha atenta", 7], ["wed:palma", "Tu palma de la mano", 6], ["wed:sentidos", "Mindfulness para los sentidos", 6], ["wed:felices", "Momentos felices", 4], ["fri:poderes", "Súper poderes", 7], ["fri:pelota", "Pelota imaginaria", 7], ["fri:compra", "Lista de la compra de yoga", 6], ["fri:obstaculos", "Juego de obstáculos", 6], ["fri:stop", "Yoga stop", 7], ["tue:casa", "Mi casa del árbol", 11], ["wed:botella", "Botella de la Calma", 8],
  ["thu:mariposa", "Saludo de la Mariposa", 11], ["thu:barco", "El Barco", 6], ["fri:viento", "Sopla el viento", 7],
];
for (const [route, title, steps] of GUIDED) {
  test(`${title}: se abre, avanza y retrocede por los pasos`, async ({ page }) => {
    const errors = watch(page);
    await open(page, route);
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
    await expect(page.getByText(`Paso 1 de ${steps}`)).toBeVisible();
    await page.getByRole("button", { name: "Siguiente" }).click();
    await expect(page.getByText(`Paso 2 de ${steps}`)).toBeVisible();
    await page.getByRole("button", { name: "Anterior" }).click();
    await expect(page.getByText(`Paso 1 de ${steps}`)).toBeVisible();
    for (let i = 1; i < steps; i++) await page.getByRole("button", { name: "Siguiente" }).click();
    await expect(page.getByRole("button", { name: "Siguiente" })).toBeDisabled();
    expect(errors).toEqual([]);
  });
}

test("una lección guiada se reproduce sola, con reloj simulado", async ({ page }) => {
  const errors = watch(page);
  await page.clock.install();
  await open(page, "tue:tensa");
  await page.getByRole("button", { name: "Escuchar" }).click();
  await expect(page.getByRole("button", { name: "Pausa" })).toBeVisible();
  await page.clock.runFor(14000);
  await expect(page.getByText(/Paso [2-9] de 8/)).toBeVisible();
  await page.getByRole("button", { name: "Pausa" }).click();
  expect(errors).toEqual([]);
});

test("Botella de la Calma muestra la ficha de materiales", async ({ page }) => {
  await open(page, "wed:botella");
  await page.getByText("Cómo hacerla").click();
  await expect(page.getByText("Jabón líquido transparente", { exact: true })).toBeVisible();
});

test("Jarrón de la Gratitud: meter, abrir, vaciar y recordar", async ({ page }) => {
  const errors = watch(page);
  await open(page, "wed:gratitud");
  await expect(page.getByText("El bote está vacío.")).toBeVisible();
  await page.getByLabel("Hoy estoy agradecido por…").fill("mi perro <b>Toby</b>");
  await page.getByRole("button", { name: "Meter en el bote" }).click();
  await expect(page.getByText("1 en el bote")).toBeVisible();
  await page.reload();
  await expect(page.getByText("1 en el bote")).toBeVisible();
  await page.getByRole("button", { name: "Abrir el bote" }).click();
  await expect(page.locator("blockquote")).toHaveText("mi perro <b>Toby</b>"); // texto, no HTML
  await expect(page.locator("blockquote b")).toHaveCount(0);
  await page.getByRole("button", { name: "Vaciar el bote" }).click();
  await page.getByRole("button", { name: "Sí, vaciar" }).click();
  await expect(page.getByText("El bote está vacío.")).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem("respira-gratitud"))).toBe("[]");
  expect(errors).toEqual([]);
});

test("Jarrón de la Gratitud ignora datos manipulados", async ({ page }) => {
  const errors = watch(page);
  await page.addInitScript(() => localStorage.setItem("respira-gratitud", JSON.stringify([1, null, { a: 1 }, "<img src=x onerror=window.__p=1>"])));
  await page.goto("/#wed:gratitud");
  await expect(page.getByText("1 en el bote")).toBeVisible();
  await page.getByRole("button", { name: "Abrir el bote" }).click();
  expect(await page.evaluate(() => (window as unknown as { __p?: number }).__p)).toBeUndefined();
  expect(errors).toEqual([]);
});

test("Semáforo yoga: cambia de luz sin repetir y nombra la postura en rojo", async ({ page }) => {
  const errors = watch(page);
  await open(page, "fri:semaforo");
  await expect(page.getByText("Pulsa «Cambiar luz» para empezar.")).toBeVisible();
  let prev = "", red = 0;
  for (let i = 0; i < 12; i++) {
    await page.getByRole("button", { name: "Cambiar luz" }).click();
    const t = (await page.locator(".said").textContent()) ?? "";
    expect(t).toMatch(/^Luz (verde|amarilla|roja)/);
    expect(t.slice(0, 8)).not.toBe(prev); prev = t.slice(0, 8);
    if (t.startsWith("Luz roja")) { red++; expect(t).toMatch(/congelados en (postura del|postura de la)/); }
  }
  expect(red).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test("las nuevas actividades se pueden planificar, abrir desde el panel y verse en inglés", async ({ page }) => {
  await open(page, "");
  await page.locator(".plan-edit > summary").click();
  await page.getByRole("button", { name: "Vaciar semana" }).click();
  await page.locator(".chip", { hasText: "Tensa y Relaja" }).click();
  await page.locator(".tile", { hasText: "Tensa y Relaja" }).getByRole("button", { name: /Abrir/ }).click();
  await expect(page.getByRole("heading", { name: "Tensa y Relaja" })).toBeVisible();
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Tense and Release" })).toBeVisible();
});

for (const route of ["thu:mariposa", "thu:barco"]) {
  test(`${route}: el dibujo de cada postura queda visible (no solo un destello)`, async ({ page }) => {
    await open(page, route);
    for (let i = 0; i < 3; i++) {
      await page.getByRole("button", { name: "Siguiente" }).click();
      await page.waitForTimeout(700);
      const info = await page.evaluate(() => { const s = document.querySelector<HTMLImageElement>(".scene.posebox img"); return s ? { op: getComputedStyle(s).opacity, w: s.naturalWidth, h: s.getBoundingClientRect().height } : null; });
      expect(info).not.toBeNull();
      expect(Number(info?.op)).toBe(1); expect(info?.w).toBeGreaterThan(0); expect(info?.h).toBeGreaterThan(100);
    }
  });
}

test("Sopla el viento: en los pasos del viento alterna dos posturas del árbol", async ({ page }) => {
  await open(page, "fri:viento");
  await page.getByRole("button", { name: "Siguiente" }).click();
  const src = () => page.locator(".scene.posebox img").getAttribute("src");
  const seen = new Set<string | null>();
  for (let i = 0; i < 4; i++) { seen.add(await src()); await page.waitForTimeout(2600); }
  expect(seen.has("img/treeopen.webp")).toBe(true);
  expect(seen.has("img/treepalms.webp")).toBe(true);
});
