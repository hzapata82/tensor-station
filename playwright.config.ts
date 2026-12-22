import { defineConfig, devices } from "@playwright/test";

const port = 3100;
const baseURL = `http://localhost:${port}`;

// Prueba la aplicación compilada: ejecuta antes `npm run build`.
export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 60_000,
  use: { actionTimeout: 10_000, launchOptions: { executablePath: process.env.CHROMIUM_PATH }, baseURL, trace: "retain-on-failure", locale: "es-MX", timezoneId: "Asia/Tokyo" },
  projects: [
    { name: "escritorio", use: { ...devices["Desktop Chrome"], timezoneId: "Asia/Tokyo" } },
    { name: "móvil", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npx prisma migrate deploy && npx next start -p ${port}`,
    url: baseURL,
    reuseExistingServer: false,
    env: {
      DATABASE_URL: process.env.TEST_DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/tensor_test",
      BETTER_AUTH_URL: baseURL,
      BETTER_AUTH_SECRET: "solo-para-pruebas-locales-0123456789abcdef",
    },
  },
});
