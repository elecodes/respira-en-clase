import { defineConfig } from "@playwright/test";

const chrome = process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : {};
const viewport = { width: 400, height: 900 };
// Dos ediciones: la completa (puerto 4173) y la de prueba (4174), con su propia carpeta de salida.
export default defineConfig({
  testDir: "tests/e2e",
  webServer: [
    { command: "npm run build && npm run preview -- --port 4173 --bypass-lock", port: 4173, reuseExistingServer: true },
    { command: "npm run build:trial && npx vite preview --outDir dist-trial --port 4174 --bypass-lock", port: 4174, reuseExistingServer: true },
  ],
  projects: [
    { name: "full", testIgnore: /trial\.spec\.ts/, use: { launchOptions: chrome, baseURL: "http://localhost:4173", viewport } },
    { name: "trial", testMatch: /trial\.spec\.ts/, use: { launchOptions: chrome, baseURL: "http://localhost:4174", viewport } },
  ],
});
