# Quality Assurance & Security Report

Date: 27 October 2026. Build: Next.js 16.4.3, Node 22.22.0, Chromium (Playwright 1.63.0).

All results below are from actual runs in the build environment. Lighthouse figures come from local runs against `next start` over plain HTTP. Real-world numbers depend on the host, network and device.

## Results

| Check | Command | Result |
|---|---|---|
| TypeScript (strict, `noUncheckedIndexedAccess`) | `npm run typecheck` | Pass, 0 errors |
| ESLint (Next core-web-vitals and TypeScript) | `npm run lint` | Pass, 0 errors, 0 warnings |
| Unit tests (Vitest) | `npm test` | **35 / 35 passed** (3 files) |
| End-to-end (Playwright) | `npm run test:e2e` | **90 passed, 0 failed, 1 skipped**. The skip is the mobile-only menu test on the desktop project, by design. |
| Production build | `npm run build` | Pass, 0 warnings. 23 routes: 22 static or SSG, 1 dynamic (`/api/contact`). |
| Dependency audit | `npm audit` | 0 vulnerabilities (all and production-only) |
| Secret scan | regex scan of tracked files for common key formats, plus a check that no `.env` file is committed | No findings |
| Client bundle secret check | e2e test | No server env names in client JS |

### What the e2e suite covers

- **All 15 public routes:** status 200, a single `h1`, title, meta description, https canonical, Open Graph and valid JSON-LD. Titles are unique. The custom 404 returns status 404.
- **Links:** every internal link found on every route resolves with 200. Every `target="_blank"` link carries `rel="noopener"`.
- **Content rules:** footer links are exactly the three confirmed profiles. The Medium essay keeps its original title, date and link, and canonicalises to Medium. Case studies list undocumented sections rather than rendering them. Preview mode labels pending items and serves `noindex`.
- **Project filters:** filtering by category, status and year, syncing to the URL, persistence across reload, the empty state and clearing.
- **Writing:** search, category filter, related writing and share links.
- **Contact form:** accessible errors (`aria-invalid`, `aria-describedby`, focus on the first invalid field), successful submit (dry-run delivery), and a submit with **JavaScript disabled** (303 redirect).
- **Contact API:** cross-origin requests get 403; invalid input gets 422 with field errors; oversized bodies get 413; honeypot submissions get a decoy 200; the 6th request in a window gets 429; GET gets 405. In production mode with no delivery configured it returns 503 "unavailable".
- **Security headers:** CSP (`frame-ancestors 'none'`, `object-src 'none'`), HSTS, nosniff, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and no `X-Powered-By`.
- **Accessibility:** axe-core with WCAG 2.0/2.1/2.2 A and AA plus best-practice rules, on all 15 routes plus the 404 page, in **light and dark** colour schemes. 0 violations. A further axe run checks the form in its error state.
- **Keyboard:** the skip link is the first tab stop and moves focus to `main`. Main navigation and the mobile menu (Escape closes it, `aria-expanded` is correct) are covered, and focus outlines are visible.
- **Responsive:** no horizontal overflow on any route at desktop or Pixel 7 sizes. Web fonts load. CLS stays under 0.1. `prefers-reduced-motion` disables animation.
- **Production mode:** no "Awaiting confirmation" text anywhere; unconfirmed ventures, draft principles and aggregator-only education are hidden; `robots.txt` allows crawling and lists the sitemap; the sitemap excludes link-only Medium entries; Person JSON-LD carries 3 `sameAs` links; the OG image renders as PNG.

### Lighthouse (production build, local)

| Route | Mobile perf | Desktop perf | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|
| `/` | 94 | 100 | 100 | 100 | 100 |
| `/about` | 94 | 100 | 100 | 100 | 100 |
| `/work` | 93 | 100 | 100 | 100 | 100 |
| `/work/agency-banking-network-development` | 94 | 100 | 100 | 100 | 100 |
| `/writing` | 93 | 100 | 100 | 100 | 100 |
| `/writing/the-politics-of-the-corporate-world` | 94 | 100 | 100 | 100 | 100 |
| `/ventures` | 94 | 100 | 100 | 100 | 100 |
| `/principles` | 94 | 100 | 100 | 100 | 100 |
| `/contact` | 96 | 100 | 100 | 100 | 100 |

Mobile, under Lighthouse's simulated slow 4G: FCP about 0.76 s, LCP 2.6–3.2 s, CLS 0.000, TBT 55–140 ms. Desktop LCP is about 0.6–0.7 s.

## Defects found and fixed during testing

1. **Line breaks survived in single-line contact fields.** The name is used in the email subject, so this was a header-injection risk. Fix: single-line fields now remove every control character, including CR and LF. A unit test asserts this.
2. **Focus was stolen after a validation error.** Focus moved to the first invalid field and was then pulled to the status box. Fix: the status box receives focus only for send outcomes.
3. **Decorative "PT" watermark failed axe contrast checks.** It is now an SVG graphic inside an `aria-hidden` panel.
4. **Zod's `Function("")` JIT probe triggered a CSP violation** on `/contact` and lowered the best-practices score to 96. Fix: `z.config({ jitless: true })`.
5. **Slow mobile LCP (about 3.7 s, performance 86–91).** Fix: switched to weight-axis Newsreader files (279 KB → 122 KB), used a metric-matched Times New Roman fallback, and removed the entrance animation from the LCP element.
6. **The `fs`-based writing loader leaked into client bundles**, which broke the build. It is now split into a server loader and client-safe helpers.
7. **`@axe-core/playwright` pulled in a mismatched `playwright-core`.** It is pinned with an npm `overrides` entry.

No test was weakened to get a pass. Where tests changed, it was to fix a wrong locator (Next's route announcer also has `role="alert"`; the article page has several `<time>` elements). The assertions themselves are unchanged.

## Known limitations and unresolved risks

- **Content is incomplete by design.** Outcomes, roles and dates for the agency banking and Bordo projects are unverified, so they are left out. See `research/open-questions.md`.
- **LinkedIn and Medium could not be opened directly.** The build environment's network policy blocked them. Claims sourced from them rest on Paul's brief and search-engine snippets, and should be checked against the live pages before launch.
- **The rate limiter is per instance and in memory.** Use a shared store or platform firewall rule for real protection on serverless hosting.
- **CSP allows `'unsafe-inline'` scripts**, which statically prerendered Next.js pages require. It is mitigated by having no user-generated HTML: Markdown comes only from the repository.
- **Contact delivery is untested against the live Resend API.** No credentials were available. The request shape is unit-tested with a mocked `fetch`.
- **Lighthouse ran over HTTP on localhost.** HSTS and `upgrade-insecure-requests` only take effect over HTTPS in production.
- **No real-user Core Web Vitals monitoring** is installed, by choice: no third-party tracking. Use Vercel Speed Insights or the Chrome UX Report after launch if consent and disclosure are acceptable.
- **The placeholder domain** `https://paultoje.com` is used in canonicals until `NEXT_PUBLIC_SITE_URL` is set.
- Nothing here guarantees the site is bug-free or fully secure. These are the checks that were run and their results.
