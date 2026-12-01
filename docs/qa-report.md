# Quality assurance, performance, accessibility and security report

Version 3 (the "Institution Builder" redesign), 1 December 2026. Build: Next.js 16.4.6, Node 22, Chromium (Playwright 1.63.0), Lighthouse 12.

Every result below comes from an actual run in the build environment, against `next start` over local HTTP. Real-world numbers will depend on the host, the CDN and the visitor's network. Passing automated tests does not prove the site is free of bugs or fully secure.

## Results

| Check | Command | Result |
|---|---|---|
| TypeScript (strict) | `npm run typecheck` | Pass, 0 errors |
| ESLint | `npm run lint` | Pass, 0 errors, 0 warnings |
| Unit tests (Vitest) | `npm test` | **55 / 55 passed** |
| End-to-end (Playwright) | `npm run test:e2e` | **106 passed, 0 failed, 1 skipped** (a mobile-only test on the desktop project) |
| Production build | `npm run build` | Pass. Every page is static or SSG except `/api/contact`. |
| Dependency audit | `npm audit` | 0 vulnerabilities (production and development) |
| Photo metadata | scan of all 66 published derivatives | 0 with EXIF, XMP or IPTC data |

### What the tests cover

- **Routes:** all 16 public routes (status 200, a single `h1`, unique title, description, canonical, Open Graph, valid JSON-LD), the 404 page, preview-only routes, and redirects from old URLs (`/writing`, `/media`, `/ventures`).
- **Accessibility:** axe (WCAG 2.2 AA plus best practice) on every route, in **light and dark** themes. The contact form is also checked in its error state.
- **Imagery:** every image loads and has alt text. Photos are served as AVIF and WebP with responsive sources. Originals are not served (404). The hero portrait is eager-loaded with `fetchpriority="high"`. The lightbox opens with the keyboard, closes with Escape and returns focus.
- **Navigation:** skip link, the desktop nav and mobile drawer reach every section, the drawer closes on Escape, visible focus, theme switching applies immediately and **persists across pages**, and the system dark preference is respected.
- **Interactions:** work filters (URL sync, reload, clear, empty state), perspectives search and categories (empty state), the article's reading progress, sources, author box and sharing, the speaking page's copy buttons, the media-kit download and the preset invitation topic.
- **Contact:** accessible validation, successful submission (dry run), no-JavaScript fallback, same-origin check, field errors, size limit, honeypot, rate limit (5 per 10 minutes), and rejection of non-POST methods.
- **Production mode:** no pending, draft or "awaiting" content anywhere. Unconfirmed ventures, first-person drafts and uncleared photos are hidden, while cleared photos show. The sitemap and `robots.txt` allow indexing. The feed excludes drafts. Share images render.
- **Unit:** content integrity, banned inflated wording, bio word counts (50, 100 and 250 words), the editorial workflow (draft, review and scheduled states), the feed, contact validation, the photo manifest rules, and the image pipeline on a synthetic image carrying GPS data and a rotated orientation.

## Lighthouse (mobile profile: simulated slow 4G, mid-range phone)

| Page (production build) | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 92 | 100 | 100 | 100 | 3.1 s | 0.008 | 160 ms |
| `/about` | 86 | 100 | 100 | 100 | 3.7 s | 0 | 150 ms |
| `/perspectives/the-politics-…` | 89 | 100 | 100 | 100 | 3.3 s | 0 | 130 ms |
| `/speaking` | 88 | 100 | 100 | 100 | 3.5 s | 0 | 120 ms |

Preview-build runs of the same pages scored 86–97 for performance, with LCP between 2.1 s and 3.8 s. Simulated runs vary by several points from one run to the next. The GOSA case study scored 86, with a 3.8 s LCP (a large product screenshot).

**Against the targets:** accessibility, best practices and SEO meet the targets (≥95) everywhere tested. CLS (≤0.1) and TBT are met. **Performance ≥90 and LCP ≤2.5 s are not reliably met** on the simulated slow-4G profile. Lighthouse's simulated profile is harsher than most 4G connections in Lagos, but it is representative of weaker networks.

Optimisations already made:
- Self-hosted fonts. The 132 KB serif is not preloaded (this traded a brief font swap for 0.6–1.0 s of LCP). The italic is a separate 64 KB file loaded only when needed.
- AVIF and WebP at four widths, with no upscaling and accurate `sizes`. The hero is eager and high-priority. Everything else is lazy-loaded.
- CSS-only scroll animations and reading progress, so no animation JavaScript ships. The only client-side code is the header, theme switch, lightbox, filters and forms.

Next steps if the target matters: serve from a CDN edge close to Lagos, inline critical CSS, subset Newsreader to the glyphs actually used, and give the hero a smaller `sizes` value on phones.

## Security review

| Area | Status |
|---|---|
| Response headers | CSP (`default-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, `form-action 'self'`), 2-year HSTS with preload, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` and COOP. `X-Powered-By` is removed. |
| CSP trade-off | `script-src 'unsafe-inline'` is needed for Next.js on statically rendered pages and for the theme script that prevents a flash. There are no third-party scripts at all. |
| Contact endpoint | Server-side zod validation, control characters stripped, single-line header fields, 16 KB body limit, same-origin check, honeypot, minimum and maximum form age, per-IP rate limit, and a never-false success message. Secrets are server-only, and a test confirms they're absent from client bundles. |
| Rate-limit caveat | The limiter keeps its counts in memory, per instance. **Before launch,** add a shared-store or edge rate limit (see `docs/deployment.md`). |
| HTML injection | Article HTML comes only from Markdown files in the repository. No user input is rendered as HTML. JSON-LD escapes `<`. |
| Photos | Originals are git-ignored and never served. All metadata, including GPS, is stripped from derivatives. Uncleared photos never render in production. |
| Privacy | No cookies, no analytics and no third-party requests. The theme choice is stored in the visitor's own browser. The privacy notice is updated to say so. |
| Admin interface | None. Content is edited through Git, so there's no login to attack. Access control is GitHub's (turn on 2FA on the account). |
| Publication review | Content states (`pending`, and `draft`, `review` or `scheduled`) gate production. Third-party consent gates photos. First-person drafts can't reach production unapproved. |
| Dependencies | `npm audit`: 0 vulnerabilities. Next.js was updated to 16.4.6 for moderate advisories in 16.4.3. |

## Known issues and limits

- Performance is below 90 on some pages in Lighthouse's slow-4G simulation (see above).
- Rate limiting is per instance, in memory.
- The no-JavaScript contact fallback redirects to `/contact` even when the form was sent from `/speaking`.
- Social platforms and Google Photos couldn't be reached from the build environment, so profile verification is partial (`research/social-accounts.md`).
- HEIC decoding (via `heic-convert`) is implemented but untested on a real HEIC file. Every supplied ".HEIC" original was actually JPEG data.
- Lighthouse and the screenshots ran in one environment, on one Chromium version. Safari and iOS rendering haven't been checked on a real device.
