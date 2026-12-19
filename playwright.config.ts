import { defineConfig, devices } from "@playwright/test"

// Testes ponta a ponta: rodam contra um site já no ar (local ou homologação).
// BASE_URL=http://localhost:3000 E2E_EMAIL=... E2E_SENHA=... npm run test:e2e
export default defineConfig({
  testDir: "e2e",
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  // O banco de desenvolvimento fica no Aiven (EUA): cada ação faz algumas idas e voltas.
  expect: { timeout: 15_000 },
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    trace: "retain-on-failure",
    locale: "pt-BR",
  },
  projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } }],
})
