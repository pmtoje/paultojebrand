import { expect, test } from "@playwright/test";
import { allRoutes } from "./routes";

test.describe("production mode", () => {
  test("no pending content anywhere", async ({ page }) => {
    for (const route of allRoutes) {
      await page.goto(route);
      await expect(page.getByText(/Awaiting (confirmation|consent|original)|Draft for Paul|Preview/)).toHaveCount(0);
    }
  });

  test("unconfirmed ventures, drafts and uncleared photos are hidden", async ({ page }) => {
    await page.goto("/work");
    for (const name of ["DKTA", "StitchWorks Collective"]) await expect(page.getByRole("heading", { name, exact: true })).toHaveCount(1);
    await expect(page.getByRole("heading", { name: /^Wakeel: agency banking/ })).toHaveCount(1);
    await page.goto("/about");
    await expect(page.getByText("Nexford")).toHaveCount(0);
    await expect(page.getByText("I start with the rule")).toHaveCount(0);
    await expect(page.getByText("What I believe")).toHaveCount(0);
    // Cleared photographs publish; photos awaiting consent do not.
    await expect(page.getByRole("img", { name: /grey button-down shirt/ }).first()).toBeVisible();
    await expect(page.getByRole("img", { name: /group selfie/ })).toHaveCount(0);
    await page.goto("/impact");
    await expect(page.getByRole("img", { name: /school courtyard/ })).toHaveCount(0);
    await page.goto("/");
    await expect(page.getByText("Can't wait to tell the world my story.").first()).toBeVisible();
    await expect(page.getByRole("img", { name: /shared? a meal|sharing a meal/ })).toHaveCount(0);
  });

  test("is indexable with sitemap and robots", async ({ page, request }) => {
    await page.goto("/");
    expect(await page.locator('meta[name="robots"]').getAttribute("content")).toContain("index");
    expect(await page.locator('meta[name="robots"]').getAttribute("content")).not.toContain("noindex");
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Sitemap: https://paultoje.com/sitemap.xml");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("https://paultoje.com/work/gosa-cooperative-operating-system");
    expect(sitemap).not.toContain("/perspectives/innovation-the-key-to-nigerias-development");
    expect(sitemap).not.toContain("writing-the-rulebook-first");
    expect(sitemap).toContain("https://paultoje.com/beyond-the-work");
  });

  test("Person structured data lists confirmed profiles", async ({ page }) => {
    await page.goto("/");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const person = blocks.map((b) => JSON.parse(b)).find((d) => d["@type"] === "Person");
    expect(person.name).toBe("Paul Toje");
    expect(person.sameAs).toHaveLength(3);
  });

  test("contact reports unavailable when delivery is not configured", async ({ request, baseURL }) => {
    const res = await request.post("/api/contact", {
      headers: { Origin: baseURL!, Accept: "application/json", "x-forwarded-for": "10.3.0.1" },
      data: { name: "Ada Obi", email: "ada@example.com", topic: "media", consent: "yes", message: "Long enough message for validation." },
    });
    expect(res.status()).toBe(503);
    expect((await res.json()).outcome).toBe("unavailable");
  });

  test("case studies and articles have their own share images", async ({ page, request }) => {
    for (const route of ["/work/gosa-cooperative-operating-system", "/perspectives/the-politics-of-the-corporate-world"]) {
      await page.goto(route);
      const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
      expect(og).toContain(`${route}/opengraph-image`);
      const res = await request.get(new URL(og!).pathname + new URL(og!).search);
      expect(res.status()).toBe(200);
      expect(res.headers()["content-type"]).toBe("image/png");
    }
  });

  test("feed and speaking kit hide drafts", async ({ page, request }) => {
    const xml = await (await request.get("/feed.xml")).text();
    expect(xml).toContain("https://paultoje.com/feed.xml");
    expect(xml).not.toContain("Writing the Rulebook First");
    await page.goto("/speaking");
    await expect(page.getByText("Terms of use")).toHaveCount(0);
    await expect(page.getByRole("link", { name: /^Download \(\d+ × \d+\)$/ }).first()).toBeVisible();
  });

  test("Open Graph image renders", async ({ request }) => {
    const res = await request.get("/opengraph-image");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/png");
  });
});
