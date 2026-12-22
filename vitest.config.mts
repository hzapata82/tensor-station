import path from "node:path";
import { defineConfig } from "vitest/config";

const url = process.env.TEST_DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/tensor_test";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  test: {
    include: ["tests/**/*.test.ts"],
    globalSetup: "./tests/setup.ts",
    // Las pruebas usan una base real y solo la de pruebas, nunca DATABASE_URL.
    env: { DATABASE_URL: url, TZ: "UTC" },
  },
});
