import { expect, test } from "@playwright/test";
import { allRoutes, previewRoutes } from "./routes";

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
    for (const route of ["/", "/about", "/work/gosa-cooperative-operating-system", "/perspectives/the-politics-of-the-corporate-world"]) {
      await page.goto(route);
      const rels = await page.locator('a[target="_blank"]').evaluateAll((as) => as.map((a) => a.getAttribute("rel") ?? ""));
      for (const rel of rels) expect(rel).toContain("noopener");
    }
  });
});

test.describe("imagery", () => {
  test("every image on every route loads, has alt text, and screenshots are labelled fictional", async ({ page }) => {
    test.setTimeout(180_000); // scrolls through every route to load lazy images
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
    const captions = await page.locator("section[aria-labelledby='gallery'] figcaption").allTextContents();
    expect(captions.length).toBeGreaterThanOrEqual(6);
    for (const c of captions) expect(c).toContain("fictional");
  });

  test("homepage hero shows an authentic portrait above the fold, not lazy-loaded", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const hero = page.locator("section[aria-labelledby='hero-title']");
    const img = hero.locator("img").first();
    await expect(img).toBeVisible();
    await expect(img).toHaveAttribute("loading", "eager");
    await expect(img).toHaveAttribute("fetchpriority", "high");
    expect(await img.getAttribute("alt")).toMatch(/Paul Toje/);
    const box = await img.boundingBox();
    expect(box!.y).toBeLessThan(900);
    await expect(hero.getByRole("link", { name: "Explore my work" })).toBeInViewport();
  });

  test("photographs are served as AVIF/WebP with responsive sources and no originals", async ({ page, request }) => {
    await page.goto("/about");
    const sources = await page.locator("picture source").evaluateAll((s) => s.map((x) => [x.getAttribute("type"), x.getAttribute("srcset")]));
    expect(sources.some(([t]) => t === "image/avif")).toBe(true);
    expect(sources.some(([, set]) => (set ?? "").includes("768w"))).toBe(true);
    expect((await request.get("/assets-original/photography/IMG_0281.HEIC")).status()).toBe(404);
  });

  test("lightbox opens with the keyboard and closes with Escape", async ({ page }) => {
    await page.goto("/about");
    const opener = page.getByRole("button", { name: /View larger/ }).first();
    await opener.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });
});

test.describe("content rules", () => {
  test("only confirmed social profiles are linked", async ({ page }) => {
    await page.goto("/");
    const social = await page.locator('footer a[rel~="me"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    expect(social.sort()).toEqual(["https://github.com/pmtoje", "https://medium.com/@pmtoje", "https://ng.linkedin.com/in/paul-toje-61a90b107"]);
  });

  test("Medium essays keep original title, date and link", async ({ page }) => {
    await page.goto("/perspectives/innovation-the-key-to-nigerias-development");
    await expect(page.locator("h1")).toHaveText("Innovation: The Key to Nigeria's Development");
    await expect(page.locator("header time").first()).toHaveAttribute("datetime", "2023-02-18");
    await expect(page.getByRole("link", { name: /Read on Medium/ })).toHaveAttribute("href", "https://medium.com/@pmtoje/introduction-e3b6be4bbb0c");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://medium.com/@pmtoje/introduction-e3b6be4bbb0c");
  });

  test("case studies list undocumented sections rather than inventing them", async ({ page }) => {
    await page.goto("/work/agency-banking-network-development");
    const box = page.locator("section[aria-labelledby='undocumented']");
    await expect(box).toContainText("Verified outcome");
    await expect(page.getByRole("heading", { name: /Verified outcome/ })).toHaveCount(0);
  });

  test("preview mode labels pending content and is not indexable", async ({ page }) => {
    await page.goto("/work");
    await expect(page.getByRole("heading", { name: "Credit360" })).toBeVisible();
    await expect(page.getByText("Awaiting confirmation").first()).toBeVisible();
    await page.goto("/about");
    await expect(page.getByText("Draft for Paul's approval").first()).toBeVisible();
    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robots).toContain("noindex");
  });

  test("old URLs redirect to their new homes", async ({ request }) => {
    for (const [from, to] of <[string, string][]>[
      ["/writing", "/perspectives"],
      ["/writing/the-politics-of-the-corporate-world", "/perspectives/the-politics-of-the-corporate-world"],
      ["/media", "/speaking"],
      ["/ventures", "/work"],
    ]) {
      const res = await request.get(from, { maxRedirects: 0 });
      expect(res.status(), from).toBe(308);
      expect(res.headers()["location"]).toContain(to);
    }
  });

  test("preview-only routes render", async ({ page }) => {
    for (const r of previewRoutes) expect((await page.goto(r))?.status(), r).toBe(200);
  });
});
