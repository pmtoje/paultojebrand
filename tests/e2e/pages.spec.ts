import { expect, test } from "@playwright/test";
import { allRoutes } from "./routes";

test.describe("every public route", () => {
  for (const route of allRoutes) {
    test(`${route} renders with complete metadata`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      expect((await page.title()).length).toBeGreaterThan(5);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.length).toBeGreaterThan(30);
      expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toMatch(/^https:\/\//);
      expect(await page.locator('meta[property="og:title"]').getAttribute("content")).toBeTruthy();
      for (const json of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(() => JSON.parse(json)).not.toThrow();
      }
    });
  }

  test("titles are unique across routes", async ({ page }) => {
    const titles = new Set<string>();
    for (const route of allRoutes) {
      await page.goto(route);
      titles.add(await page.title());
    }
    expect(titles.size).toBe(allRoutes.length);
  });

  test("unknown routes return the custom 404", async ({ page }) => {
    const res = await page.goto("/this-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page isn't here.");
  });

  test("every internal link resolves", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const route of allRoutes) {
      await page.goto(route);
      const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
      hrefs.forEach((h) => seen.add(h.split("#")[0]!.split("?")[0]!));
    }
    for (const href of seen) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });

  test("external links open safely", async ({ page }) => {
    for (const route of ["/", "/about", "/work/gosa-cooperative-operating-system", "/writing/the-politics-of-the-corporate-world"]) {
      await page.goto(route);
      const rels = await page.locator('a[target="_blank"]').evaluateAll((as) => as.map((a) => a.getAttribute("rel") ?? ""));
      for (const rel of rels) expect(rel).toContain("noopener");
    }
  });
});

test.describe("imagery", () => {
  test("every image on every route loads, has alt text, and screenshots are labelled fictional", async ({ page }) => {
    test.setTimeout(120_000); // scrolls through all 15 routes to load lazy images
    for (const route of allRoutes) {
      await page.goto(route);
      // Scroll so lazy images load.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
      });
      await page.waitForLoadState("networkidle");
      const imgs = await page.locator("img").evaluateAll((els) =>
        els.map((e) => ({ src: (e as HTMLImageElement).currentSrc, ok: (e as HTMLImageElement).complete && (e as HTMLImageElement).naturalWidth > 0, alt: e.getAttribute("alt") })),
      );
      for (const img of imgs) {
        expect(img.ok, `${route} ${img.src}`).toBe(true);
        expect(img.alt?.length, `${route} ${img.src} alt`).toBeGreaterThan(10);
      }
    }
    await page.goto("/work/gosa-cooperative-operating-system");
    const captions = await page.locator("#gallery figcaption").allTextContents();
    expect(captions.length).toBeGreaterThanOrEqual(6);
    for (const c of captions) expect(c).toContain("fictional");
  });

  test("homepage hero shows real work imagery above the fold", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const hero = page.locator("section[aria-labelledby='hero-title']");
    const img = hero.locator("img").first();
    await expect(img).toBeVisible();
    const box = await img.boundingBox();
    expect(box!.y).toBeLessThan(900);
    expect(box!.width).toBeGreaterThan(400);
    await expect(hero.getByRole("link", { name: "Explore my work" })).toBeInViewport();
  });
});

test.describe("content rules", () => {
  test("only confirmed social profiles are linked", async ({ page }) => {
    await page.goto("/");
    const social = await page.locator('footer a[rel~="me"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    expect(social.sort()).toEqual(["https://github.com/pmtoje", "https://medium.com/@pmtoje", "https://ng.linkedin.com/in/paul-toje-61a90b107"]);
  });

  test("Medium essays keep original title, date and link", async ({ page }) => {
    await page.goto("/writing/innovation-the-key-to-nigerias-development");
    await expect(page.locator("h1")).toHaveText("Innovation: The Key to Nigeria's Development");
    await expect(page.locator("header time")).toHaveAttribute("datetime", "2023-02-18");
    await expect(page.getByRole("link", { name: /Read on Medium/ })).toHaveAttribute("href", "https://medium.com/@pmtoje/introduction-e3b6be4bbb0c");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://medium.com/@pmtoje/introduction-e3b6be4bbb0c");
  });

  test("case studies list undocumented sections rather than inventing them", async ({ page }) => {
    await page.goto("/work/agency-banking-network-development");
    const box = page.getByRole("complementary", { name: "Documentation status" });
    await expect(box).toContainText("Verified outcomes");
    await expect(page.getByRole("heading", { name: "Verified outcomes" })).toHaveCount(0);
  });

  test("preview mode labels pending content", async ({ page }) => {
    await page.goto("/ventures");
    await expect(page.getByRole("heading", { name: "DKTA" })).toBeVisible();
    await expect(page.getByText("Awaiting confirmation").first()).toBeVisible();
    await page.goto("/about");
    await expect(page.getByText("An approved portrait of Paul goes here")).toBeVisible();
    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robots).toContain("noindex");
  });
});
