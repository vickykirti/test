import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";
dotenv.config();

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 3 : undefined,
  timeout: 30_000,
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-api-report", open: "never" }],
  ],
  use: { trace: "retain-on-failure" },
  projects: [{ name: "api", testMatch: "**/*.spec.ts" }],
  outputDir: "test-results",
});
