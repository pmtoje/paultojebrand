# Quality Assurance & Security Report

Updated 27 October 2026 after the redesign. Build: Next.js 16.4.3, Node 22.22.0, Chromium (Playwright 1.63.0).

All results below are from actual runs in the build environment. Lighthouse ran locally against `next start` over plain HTTP, so real-world numbers will depend on the host and the network.

## Results

| Check | Command | Result |
|---|---|---|
| TypeScript (strict) | `npm run typecheck` | Pass, 0 errors |
| ESLint | `npm run lint` | Pass, 0 errors, 0 warnings |
| Unit tests (Vitest) | `npm test` | **38 / 38 passed** |
| End-to-end (Playwright) | `npm run test:e2e` | **77 passed, 0 failed, 1 skipped** (the mobile-only menu test, on the desktop project), on two consecutive full runs |
| Production build | `npm run build` | Pass, 0 warnings, 28 routes (27 static or SSG, 1 dynamic `/api/contact`) |
| Dependency audit | `npm audit` | 0 vulnerabilities |
| Secret check | e2e bundle scan, plus a check that no `.env` file is tracked | No findings |

### What the e2e suite covers

- **All 15 public routes:** status 200, a single `h1`, title, description, canonical, Open Graph and valid JSON-LD. Titles are unique. The custom 404 returns status 404.
- **Imagery (new):** every image on every route loads (`naturalWidth > 0`) and has descriptive alt text. Every GOSA gallery caption says the data is fictional. The homepage hero shows real work imagery above the fold at 1440×900, with "Explore my work" in view.
- **Links:** every internal link on every route resolves, and external links carry `rel="noopener"`.
- **Content rules:**
  - Only the three confirmed profiles are linked.
  - Medium essays keep their original title, date and link, and canonicalise to Medium.
  - Case studies list undocumented sections instead of inventing them.
  - Preview mode labels pending items, shows the portrait placeholder and serves `noindex`.
  - Production hides pending items, the placeholder and aggregator-only education, and shows the map in place of the portrait.
- **Interactions:** project filters (with URL sync, reload and clear), writing search and categories, related writing and share links.
- **Contact form and API:**
  - Accessible errors, with focus on the first invalid field. A valid submit works, with or without JavaScript.
  - Cross-origin requests get 403; invalid input gets 422; oversized bodies get 413.
  - Honeypot submissions get a decoy response.
  - The 6th request in a window gets 429; GET gets 405.
  - Production with no delivery configured returns 503.
- **Security headers:** CSP, HSTS, nosniff, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy`, with no `X-Powered-By`.
- **Accessibility:** axe-core with WCAG 2.0/2.1/2.2 A and AA plus best practices on all 15 routes and the 404 page, with 0 violations, plus a check on the form's error state. The site now uses one art-directed palette and no longer follows the OS dark mode, so the separate dark-scheme pass was retired.
- **Keyboard:** skip link, main navigation, and the full-screen mobile menu (`aria-expanded`, Escape to close), with visible focus.
- **Responsive:** no horizontal overflow at desktop or Pixel 7 sizes. Fraunces loads, CLS stays under 0.1, and reduced motion is honoured.
- **Production SEO:** `robots.txt`, the sitemap, Person JSON-LD with `sameAs`, and per-page Open Graph images for case studies and essays.

### Lighthouse (production build, local, after the redesign)

| Route | Mobile perf | Desktop perf | A11y | Best practices | SEO |
|---|---|---|---|---|---|
| `/` | 91 | 100 | 100 | 100 | 100 |
| `/about` | 92 | 100 | 100 | 100 | 100 |
| `/work` | 93 | 100 | 100 | 100 | 100 |
| `/work/gosa-cooperative-operating-system` | 94 | 100 | 100 | 100 | 100 |
| `/work/agency-banking-network-development` | 92 | 100 | 100 | 100 | 100 |
| `/ventures` | 91 | 100 | 100 | 100 | 100 |
| `/writing` | 93 | 100 | 100 | 100 | 100 |
| `/writing/the-politics-of-the-corporate-world` | 93 | 100 | 100 | 100 | 100 |
| `/principles` | 93 | 100 | 100 | 100 | 100 |
| `/contact` | 92 | 100 | 100 | 100 | 100 |

Mobile LCP is 2.9–3.4 s under simulated slow 4G, and the LCP element is hero text. Desktop LCP is 0.7–0.8 s. CLS is at most 0.039 (`/writing` on desktop). Scores varied by about ±3 points between runs. One earlier run put `/work/gosa-…` at 89 on mobile.

**Trade-off recorded:** switching to Fraunces's weight-only files would save about 60 KB of fonts and some mobile LCP, but it removes optical sizing and visibly degrades the display type. The optical-size files were kept, and the italic face was split out so it isn't preloaded.

## Visual review

Rendered screenshots were captured and inspected at 1440×900 and 390×844 for: home, About, Work, all three case studies, Ventures, Writing, an essay page, Principles, Contact and the 404 page. Defects found and fixed:

1. The hero CTAs fell below the fold at 1440×900 because the two-line name was too tall. The name was reset to one line across the full width.
2. The translucent sticky header looked grey-green over ivory. It is now solid.
3. The case-study gallery left phones alone in rows with empty space. Screens are now paired desktop and phone, with the last row in halves.
4. The browser frame in the GOSA feature ran into the viewport edge. The offset was removed.
5. The mobile case-study lead image was cropped too tightly. It now uses 4:3 below `sm`.
6. Large decorative gold numerals failed AA large-text contrast (2.8:1). `--gold-line` was darkened to #a07a38 (3.4:1).
7. Generic sans in share images. They now use Fraunces.

## Defects fixed in the first build (still covered by tests)

Line breaks surviving in single-line contact fields, focus stolen after validation, Zod's eval probe tripping the CSP, the server-only loader leaking into client bundles, and a `playwright-core` version mismatch.

## Known limitations and risks

- **No photograph of Paul**, and no project photos. Social platforms, LinkedIn's image CDN, Wikimedia and Unsplash were all blocked by the build environment's network policy, and Paul's GitHub avatar is a default identicon. The site uses genuine product screenshots, a factual map and original diagrams instead. A portrait slot is ready (`content/site.ts → portrait`).
- **Social research was index-only.** No Facebook, X, Instagram, TikTok, YouTube or Threads account could be found or opened, and the search tool declined some full-name person searches. See `research/social-accounts.md`.
- **The GOSA build is AI-assisted.** The site says so, based on the commit history. Paul should confirm the wording.
- The agency banking and Bordo case studies still lack roles, outcomes and photos. This is by design until Paul supplies them.
- The rate limiter is per instance. The CSP allows `'unsafe-inline'` scripts (static prerendering). Contact delivery is untested against the live Resend API.
- The placeholder domain `https://paultoje.com` stays in canonicals until `NEXT_PUBLIC_SITE_URL` is set.

These are the checks that were run and what they found. They do not make the site bug-free or fully secure.
