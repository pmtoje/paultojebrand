import { defineConfig, devices } from "@playwright/test";

const PREVIEW = 3200;
const PROD = 3201;

/**
 * Two builds: "preview" (pending content visible, contact delivery dry-run)
 * and "production" (pending content hidden, indexable). SITE_MODE is applied
 * at build time because pages are statically prerendered.
 */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { trace: "retain-on-failure" },
  projects: [
    { name: "desktop", testIgnore: /production\.spec/, use: { ...devices["Desktop Chrome"], baseURL: `http://localhost:${PREVIEW}` } },
    { name: "mobile", testMatch: /(responsive|navigation)\.spec/, use: { ...devices["Pixel 7"], baseURL: `http://localhost:${PREVIEW}` } },
    { name: "production", testMatch: /production\.spec/, use: { ...devices["Desktop Chrome"], baseURL: `http://localhost:${PROD}` } },
  ],
  webServer: [
    {
      command: `next build && next start -p ${PREVIEW}`,
      port: PREVIEW,
      timeout: 240_000,
      reuseExistingServer: !process.env.CI,
      env: { SITE_MODE: "preview", CONTACT_DRY_RUN: "true", NEXT_DIST_DIR: ".next-preview" },
    },
    {
      command: `next build && next start -p ${PROD}`,
      port: PROD,
      timeout: 240_000,
      reuseExistingServer: !process.env.CI,
      env: { SITE_MODE: "production", NEXT_DIST_DIR: ".next-prod", NEXT_PUBLIC_SITE_URL: "https://paultoje.com" },
    },
  ],
});
