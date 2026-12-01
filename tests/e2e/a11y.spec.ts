import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { allRoutes } from "./routes";

for (const scheme of ["light", "dark"] as const) {
  test.describe(`axe WCAG 2.2 AA (${scheme})`, () => {
    for (const route of [...allRoutes, "/missing-page"]) {
      test(route, async ({ page }) => {
        // Check the settled design, not a frame of the scroll-reveal animation.
        await page.emulateMedia({ reducedMotion: "reduce", colorScheme: scheme });
        await page.goto(route);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
        const issues = results.violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`);
        expect(issues, issues.join("\n")).toEqual([]);
      });
    }
  });
}

test("contact form errors are accessible", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  const results = await new AxeBuilder({ page }).include("form").analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});
