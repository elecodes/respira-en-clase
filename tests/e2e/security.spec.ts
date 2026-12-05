import { expect, test } from "@playwright/test";

test("la CSP bloquea un script inyectado y no hay violaciones al navegar", async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { __v: string[] }).__v = [];
    document.addEventListener("securitypolicyviolation", (e) => (window as unknown as { __v: string[] }).__v.push(e.violatedDirective));
  });
  await page.goto("/");
  await page.goto("/#mon:star");
  await page.goto("/#tue:nube");
  const before = await page.evaluate(() => (window as unknown as { __v: string[] }).__v);
  expect(before).toEqual([]);
  const ran = await page.evaluate(() => {
    const s = document.createElement("script");
    s.textContent = "window.__pwned = true";
    document.head.appendChild(s);
    return (window as unknown as { __pwned?: boolean }).__pwned === true;
  });
  expect(ran).toBe(false);
  const v = await page.evaluate(() => (window as unknown as { __v: string[] }).__v);
  expect(v.some((d) => d.startsWith("script-src"))).toBe(true);
});

test("un plan manipulado en localStorage no rompe la app ni ejecuta código", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("respira-plan", JSON.stringify({ mon: ["<img src=x onerror=window.__pwned=1>", 42, null], zzz: ["star"] })));
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Respira en clase" })).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { __pwned?: number }).__pwned)).toBeUndefined();
  expect(await page.locator("img[src='x']").count()).toBe(0);
  expect(errors).toEqual([]);
});
