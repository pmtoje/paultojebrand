import { expect, test } from "@playwright/test";

test.describe("work filters", () => {
  test("filter by status, sync to URL, survive reload, and clear", async ({ page }) => {
    await page.goto("/work");
    const count = page.getByRole("status").filter({ hasText: /entr/ });
    await expect(count).toHaveText("15 entries");
    await page.getByLabel("Status").selectOption("historical");
    await expect(page).toHaveURL(/status=historical/);
    await expect(page.getByRole("heading", { level: 2, name: /Bordo Village/ })).toBeVisible();
    await page.reload();
    await expect(page.getByLabel("Status")).toHaveValue("historical");
    await page.getByLabel("Industry").selectOption("Creative industries");
    await expect(page.getByText("No work matches those filters.")).toBeVisible();
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(count).toHaveText("15 entries");
    await expect(page).toHaveURL(/\/work$/);
  });
});

test.describe("perspectives", () => {
  test("search and category filter, with an empty state", async ({ page }) => {
    await page.goto("/perspectives");
    const count = page.getByRole("status").filter({ hasText: /piece/ });
    await expect(count).toHaveText("3 pieces"); // preview includes the essay in review
    await page.getByLabel("Search perspectives").fill("bureaucracy");
    await expect(count).toHaveText("1 piece");
    await expect(page.getByRole("heading", { level: 2, name: "The politics of the corporate world." })).toBeVisible();
    await page.getByLabel("Search perspectives").fill("zzz-nothing");
    await expect(page.getByText("Nothing matches that search.")).toBeVisible();
    await page.getByRole("button", { name: "Clear filters" }).click();
    await page.getByLabel("Category").selectOption("technology-and-society");
    await expect(count).toHaveText("1 piece");
  });

  test("article shows reading progress, sources, author and sharing", async ({ page }) => {
    await page.goto("/perspectives/writing-the-rulebook-first");
    await expect(page.locator(".reading-progress")).toHaveCount(1);
    await expect(page.getByRole("heading", { name: "Sources" })).toBeVisible();
    await expect(page.getByRole("region", { name: "About the author" })).toContainText("Paul Toje");
    await expect(page.getByText("In review · Awaiting confirmation")).toBeVisible();
    await page.goto("/perspectives/the-politics-of-the-corporate-world");
    const share = page.getByRole("link", { name: /share this page/ }).filter({ hasText: "LinkedIn" });
    await expect(share).toHaveAttribute("href", /linkedin\.com\/sharing\/share-offsite\/\?url=https%3A%2F%2Fmedium\.com/);
  });
});

test.describe("contact form", () => {
  test.beforeEach(async ({ page }, info) => {
    // Unique client key per test so the in-memory rate limiter doesn't couple tests.
    await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.1.${info.workerIndex}.${Math.floor(Math.random() * 250)}` });
  });

  test("shows accessible validation errors and focuses the first invalid field", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("form").getByRole("alert")).toContainText("Please check the highlighted fields");
    await expect(page.getByLabel(/^Name/)).toBeFocused();
    await expect(page.getByLabel(/^Name/)).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#email-error")).toHaveText("Please enter a valid email address.");
    await expect(page.locator("#consent-error")).toBeVisible();
  });

  test("submits a valid enquiry and confirms", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel(/^Name/).fill("Ada Obi");
    await page.getByLabel(/^Email/).fill("ada@example.com");
    await page.getByLabel(/^Topic/).selectOption("advisory");
    await page.getByLabel(/^Message/).fill("I'd like to talk about a cooperative operating system.");
    await page.getByLabel(/privacy notice/).check();
    await page.waitForTimeout(3100); // human-speed fill (bot timing check)
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Thank you" })).toBeVisible();
    await expect(page.getByLabel(/^Name/)).toHaveValue("");
  });

  test("works without JavaScript via redirect", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, extraHTTPHeaders: { "x-forwarded-for": "10.9.9.9" } });
    const page = await ctx.newPage();
    await page.goto("/contact");
    await page.getByLabel(/^Name/).fill("Ada Obi");
    await page.getByLabel(/^Email/).fill("ada@example.com");
    await page.getByLabel(/^Topic/).selectOption("media");
    await page.getByLabel(/^Message/).fill("A media request that is long enough to pass.");
    await page.getByLabel(/privacy notice/).check();
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page).toHaveURL(/\/contact\?status=sent/);
    await ctx.close();
  });
});

test.describe("contact API abuse controls", () => {
  const body = {
    name: "Ada Obi", email: "ada@example.com", topic: "media", consent: "yes",
    message: "A message long enough to be valid.", startedAt: String(Date.now() - 10_000),
  };

  test("rejects cross-origin posts", async ({ request, baseURL }) => {
    const res = await request.post("/api/contact", {
      headers: { Origin: "https://evil.example", Accept: "application/json", "x-forwarded-for": "10.2.0.1" },
      data: body,
    });
    expect(res.status()).toBe(403);
    expect(baseURL).toBeTruthy();
  });

  test("returns field errors as JSON for invalid input", async ({ request, baseURL }) => {
    const res = await request.post("/api/contact", {
      headers: { Origin: baseURL!, Accept: "application/json", "x-forwarded-for": "10.2.0.2" },
      data: { ...body, email: "nope" },
    });
    expect(res.status()).toBe(422);
    expect((await res.json()).errors.email).toBeTruthy();
  });

  test("rejects oversized bodies", async ({ request, baseURL }) => {
    const res = await request.post("/api/contact", {
      headers: { Origin: baseURL!, Accept: "application/json", "x-forwarded-for": "10.2.0.3" },
      data: { ...body, message: "x".repeat(20_000) },
    });
    expect(res.status()).toBe(413);
  });

  test("silently accepts but drops honeypot submissions", async ({ request, baseURL }) => {
    const res = await request.post("/api/contact", {
      headers: { Origin: baseURL!, Accept: "application/json", "x-forwarded-for": "10.2.0.4" },
      data: { ...body, website: "http://spam" },
    });
    expect(res.status()).toBe(200);
    expect((await res.json()).outcome).toBe("sent");
  });

  test("rate-limits after five requests per window", async ({ request, baseURL }) => {
    const headers = { Origin: baseURL!, Accept: "application/json", "x-forwarded-for": "10.2.0.5" };
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) statuses.push((await request.post("/api/contact", { headers, data: body })).status());
    expect(statuses.slice(0, 5).every((s) => s === 200)).toBe(true);
    expect(statuses[5]).toBe(429);
  });

  test("rejects non-POST methods", async ({ request }) => {
    expect((await request.get("/api/contact")).status()).toBe(405);
  });
});

test.describe("security headers", () => {
  test("are present on pages", async ({ request }) => {
    const res = await request.get("/");
    const h = res.headers();
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["content-security-policy"]).toContain("object-src 'none'");
    expect(h["strict-transport-security"]).toContain("max-age=");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["x-frame-options"]).toBe("DENY");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["permissions-policy"]).toContain("camera=()");
    expect(h["x-powered-by"]).toBeUndefined();
  });

  test("no server secrets leak into client bundles", async ({ page, request }) => {
    await page.goto("/contact");
    const scripts = await page.locator("script[src]").evaluateAll((s) => s.map((x) => (x as HTMLScriptElement).src));
    for (const src of scripts) {
      const js = await (await request.get(src)).text();
      expect(js).not.toMatch(/RESEND_API_KEY|CONTACT_TO_EMAIL|CONTACT_FROM_EMAIL/);
    }
  });
});

test.describe("feed and speaking kit", () => {
  test("Atom feed is served, discoverable and includes the essay in preview", async ({ page, request }) => {
    const res = await request.get("/feed.xml");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("application/atom+xml");
    const xml = await res.text();
    expect(xml).toContain("<title>Writing the Rulebook First</title>");
    expect(xml).toContain("/perspectives/");
    await page.goto("/about");
    expect(await page.locator('link[rel="alternate"][type="application/atom+xml"]').getAttribute("href")).toContain("/feed.xml");
  });

  test("speaking page copies biographies, offers the kit, and presets the invitation topic", async ({ page, context, request }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/speaking");
    await page.getByRole("button", { name: "Copy about 50 words biography" }).click();
    await expect(page.getByText("Copied")).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/^Paul Toje is a Nigerian/);
    await expect(page.getByLabel(/^Topic/)).toHaveValue("speaking");
    const txt = await request.get("/speaking/media-kit.txt");
    expect(txt.headers()["content-disposition"]).toContain("paul-toje-media-kit.txt");
    const body = await txt.text();
    expect(body).toContain("ABOUT 250 WORDS");
    expect(body).toContain("TOPICS AVAILABLE FOR DISCUSSION");
  });
});
