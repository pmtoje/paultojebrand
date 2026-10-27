import { expect, test } from "@playwright/test";

test("skip link is the first tab stop and moves focus to main", async ({ page }) => {
  await page.goto("/about");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("main navigation reaches every section", async ({ page, isMobile }) => {
  await page.goto("/");
  for (const name of ["About", "Work", "Ventures", "Writing", "Principles", "Contact"]) {
    if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
    const nav = page.getByRole("navigation", { name: isMobile ? "Main mobile" : "Main" });
    await nav.getByRole("link", { name, exact: true }).click();
    await expect(page.locator("h1")).toBeVisible();
    if (isMobile) {
      await expect(nav).toBeHidden(); // menu closes after navigating
      await page.getByRole("button", { name: "Menu" }).click();
    }
    await expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute("aria-current", "page");
    if (isMobile) await page.getByRole("button", { name: "Close" }).click();
  }
});

test("mobile menu opens, closes with Escape, and exposes state", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Menu" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(page.getByRole("button", { name: "Close" })).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("navigation", { name: "Main mobile" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Main mobile" })).toBeHidden();
});

test("visible focus indicator on interactive elements", async ({ page }) => {
  await page.goto("/contact");
  const input = page.getByLabel(/^Name/);
  await input.focus();
  const outline = await input.evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe("none");
});
