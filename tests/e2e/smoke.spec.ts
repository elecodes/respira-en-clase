import { expect, test } from "@playwright/test";
test("arranca sin errores de consola y respeta la CSP", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Respira en clase" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("los créditos y licencias están al alcance", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Créditos y licencias").click();
  await expect(page.getByText(/Amazon Polly/)).toBeVisible();
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByText("Credits and licences")).toBeVisible();
});
