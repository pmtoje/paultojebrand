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
  for (const name of ["About", "Work", "Perspectives", "Impact", "Beyond the Work", "Contact"]) {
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

test("theme switch applies immediately and persists across pages", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await bg()).toBe("rgb(245, 242, 235)");
  await page.getByRole("button", { name: "Switch to dark theme" }).locator("visible=true").first().click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await bg()).toBe("rgb(16, 21, 18)");
  await page.goto("/about");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Switch to light theme" }).locator("visible=true").first()).toBeVisible();
});

test("dark system preference is honoured without a stored choice", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(16, 21, 18)");
});
