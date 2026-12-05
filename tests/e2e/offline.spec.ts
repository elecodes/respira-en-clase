import { expect, test } from "@playwright/test";

test("instalable: manifiesto e iconos", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.locator('link[rel="manifest"]').getAttribute("href");
  const res = await request.get(new URL(href!, page.url()).toString());
  expect(res.ok()).toBe(true);
  const m = await res.json();
  expect(m).toMatchObject({ name: "Respira en clase", display: "standalone", start_url: "./", lang: "es" });
  const sizes = m.icons.map((i: { sizes: string; purpose: string }) => `${i.sizes}:${i.purpose}`);
  expect(sizes).toEqual(expect.arrayContaining(["192x192:any", "512x512:any", "512x512:maskable"]));
  for (const i of m.icons) expect((await request.get(new URL(i.src, new URL(href!, page.url())).toString())).ok()).toBe(true);
});

test("sin conexión: la app, las imágenes, la voz y el planificador siguen funcionando", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  // espera a que el service worker controle la página y termine de guardar todo
  await page.waitForFunction(async () => { const ks = await caches.keys(); if (!ks.length || !navigator.serviceWorker.controller) return false; const c = await caches.open(ks[0]!); return (await c.keys()).length > 100; }, undefined, { timeout: 30_000 });
  await context.setOffline(true);

  await page.reload();
  await expect(page.getByRole("heading", { name: "Mi semana" })).toBeVisible();
  await page.getByRole("checkbox").first().check();
  await expect(page.getByText("1 de 6 hechas")).toBeVisible();

  await page.goto("/#mon:lion"); await page.reload();
  await expect(page.getByRole("heading", { name: "León" })).toBeVisible();
  const imgs = await page.evaluate(async () => Promise.all([...document.querySelectorAll("svg image")].map(async (i) => { const r = await fetch(i.getAttribute("href")!); return r.ok; })));
  expect(imgs.length).toBeGreaterThan(0); expect(imgs.every(Boolean)).toBe(true);

  const audio = await page.evaluate(async () => (await Promise.all(["audio/es/breath/in.mp3", "audio/en/nube_01.mp3", "audio/es/yogui_prefix.mp3", "img/hand_open.webp"].map((u) => fetch(u).then((r) => r.ok)))));
  expect(audio).toEqual([true, true, true, true]);

  await page.goto("/#tue:nube"); await page.reload();
  await expect(page.getByRole("heading", { name: "La nube" })).toBeVisible();
  await context.setOffline(false);
});

test("las peticiones a otros sitios no pasan por el service worker", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  const r = await page.evaluate(async () => { try { await fetch("https://example.invalid/x"); return "ok"; } catch { return "error"; } });
  expect(r).toBe("error");
});
