// @ts-check
import { defineConfig, devices } from "@playwright/test";
import process from "node:process";
import { getBrowserStackCaps } from "./constants/constant.js";
/**
 * @see https://playwright.dev/docs/test-configuration
 */
const isCI = !!process.env.CI;
const isBrowserStack = process.env.environment || "local";

export default defineConfig({
  testDir: "./tests",
  timeout: 180 * 1000,
  expect: {
    timeout: 30 * 1000,
  },

  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,

  /* 🔹 Fail Fast in CI */
  forbidOnly: isCI, // prevents accidental test.only in CI

  reporter: "html",

  use: {
    // browserName: 'chromium',

    headless: isCI,
    screenshot: "only-on-failure",
    video: isCI ? "retain-on-failure" : "off",
    trace: "on-first-retry",
    actionTimeout: 20000,
    navigationTimeout: 50000,
    ...(isBrowserStack.toLowerCase() === "browserstack" && {
      connectOptions: {
        wsEndpoint: `wss://cdp.browserstack.com/playwright?caps=${encodeURIComponent(
          JSON.stringify(getBrowserStackCaps()),
        )}`,
      },
    }),
  },

  projects: [
    {
      name: "Chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    // {
    //   name: 'Firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // Optional (enable only if needed)
    // {
    //   name: 'WebKit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
  /* 🔹 Output */
  outputDir: "test-results/",

  /* 🔹 Parallel Execution */
  fullyParallel: isCI,
});
