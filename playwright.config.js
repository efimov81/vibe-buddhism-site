import { defineConfig } from "@playwright/test";
import { production } from "./site.ts";
const baseURL = "http://localhost:8081" + production.pathname;
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  use: { baseURL, reducedMotion: "reduce" },
  webServer: { command: "npm run preview", url: baseURL, reuseExistingServer: !process.env.CI },
  workers: 2,
});
