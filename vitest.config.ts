import { defineConfig } from "vitest/config"
import { fileURLToPath } from "node:url"

// Testes unitários (Node). "server-only" vira módulo vazio: fora do Next ele lançaria erro de propósito.
export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    env: { API_URL: "http://api.teste" },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "server-only": fileURLToPath(new URL("./src/server/__testes__/vazio.ts", import.meta.url)),
    },
  },
})
