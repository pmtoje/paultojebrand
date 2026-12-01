# paultoje.com

The official personal website of Paul Toje. It is built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4. Content lives in version-controlled files, so there is no CMS, database or tracking.

The visual identity is documented in [`docs/design-system.md`](docs/design-system.md), and the image sources in [`research/visual-assets.md`](research/visual-assets.md).

> **Before launch:** read [`research/open-questions.md`](research/open-questions.md). Several parts of the site wait on Paul's confirmation.

## Quick start

```bash
npm install
cp .env.example .env.local     # then edit
npm run dev                    # http://localhost:3000
```

Requires Node.js 20.9 or later.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run lint` | ESLint (Next.js core-web-vitals and TypeScript rules) |
| `npm test` | Vitest unit tests (content rules, writing loader, contact validation and abuse controls) |
| `npm run test:e2e` | Playwright end-to-end tests. Builds and serves **preview** (port 3200) and **production** (port 3201) variants, then runs page, link, filter, form, API, header, axe accessibility, responsive and production-mode suites. |
| `npm run check` | Typecheck, lint, unit tests and build |

The e2e suite needs Chromium. Run `npx playwright install chromium` once if your machine doesn't already have it.

## Environment variables

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | Canonical base URL for metadata, the sitemap and Open Graph. Defaults to `https://paultoje.com`, which is a **placeholder** until the real domain is confirmed. |
| `SITE_MODE` | build time | `production` hides all `approval: "pending"` content and allows indexing. Any other value means **preview**: pending content shows with an "Awaiting confirmation" label, and `noindex` plus a disallow-all `robots.txt` are served. |
| `RESEND_API_KEY` | server only | API key for [Resend](https://resend.com), used to deliver contact form messages |
| `CONTACT_TO_EMAIL` | server only | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | server only | Sender address on a domain verified with Resend |
| `CONTACT_DRY_RUN` | server only, tests | `true` accepts messages without sending them. **Ignored when `SITE_MODE=production`.** |

If any of the three contact variables is missing, the form still validates input but tells visitors it can't accept messages yet, and points them to LinkedIn. Nothing is lost silently.

`SITE_MODE` is applied at **build time**, because every page is statically prerendered. Rebuild after changing it.

## Project structure

```
app/                 Routes (App Router), sitemap, robots, manifest, OG image
  api/contact/       Contact form endpoint (POST)
  feed.xml/          Atom feed of writing (native articles carry full text)
  media/             Media kit page; media/bios.txt is the plain-text bio download
components/          Presentational and client components
  visuals/           Map, device frames and diagrams
content/             All site copy and data. Edit content here, not in components.
  site.ts            Positioning, navigation, confirmed social profiles
  bio.ts             Short, extended and media biographies
  projects.ts        Case studies
  ventures.ts        Ventures and initiatives
  principles.ts      Principles (drafts awaiting approval)
  media-kit.ts       Media topics and photo usage terms
  writing/*.md       Writing entries (Markdown and frontmatter; see writing/README.md)
lib/                 Content loaders, visibility rules, SEO and share-image helpers, contact logic
  geo/nigeria.ts     Generated map data (scripts/generate-map.mjs)
public/images/work/  Genuine GOSA product screenshots (fictional demo data)
scripts/             Map generator and screenshot importer
research/            Source register, claim register, social account register,
                     project inventory, open questions, brand strategy
docs/                QA and security report, post-launch roadmap
tests/unit, tests/e2e
```

## Editing content

- **Approval workflow:** every project, venture, principle and writing entry has `approval: "approved" | "pending"`. Production builds publish only approved items. To publish something, change it to `"approved"` and record the decision in `research/claim-register.md`.
- **Case studies:** set a section to `null` when it isn't documented yet. The page then lists it under "Still being documented" instead of rendering an empty or invented section.
- **Writing:** add `content/writing/<slug>.md`. For pieces first published elsewhere, set `canonicalPlatform` and `canonicalUrl`. The page then links to the original and canonicalises to it.
- **Social links:** only add an account to `socialProfiles` in `content/site.ts` once it is marked Confirmed in `research/social-accounts.md`.
- **Portrait:** none has been supplied. Put an authorised image in `public/images/paul/` and set `portrait` in `content/site.ts`. The homepage hero and About page then use it automatically. Until then, the hero shows real work imagery, and in preview mode the About page shows a labelled placeholder.
- **Map:** `node scripts/generate-map.mjs` regenerates `lib/geo/nigeria.ts` from Natural Earth data.
- **Screenshots:** `node scripts/import-gosa-screens.mjs <path-to-GOSA-clone>` re-imports the GOSA screenshots as WebP.

## Deployment

The site is a standard Next.js app. It is mostly static, plus one serverless route, `/api/contact`.

### Vercel (recommended)

1. Import the GitHub repository in Vercel.
2. Set environment variables for **Production**: `SITE_MODE=production`, `NEXT_PUBLIC_SITE_URL=https://<domain>`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
3. For **Preview** deployments, leave `SITE_MODE` unset. Previews then show pending content for Paul to review and are never indexed.
4. Add the custom domain. Vercel issues HTTPS automatically. The site sends HSTS with `preload`, so submit the domain to hstspreload.org only once you are sure every subdomain serves HTTPS.
5. Optional but recommended: add a platform rate-limit or firewall rule on `/api/contact` (see the limits below).

### Any Node host

```bash
SITE_MODE=production NEXT_PUBLIC_SITE_URL=https://<domain> npm run build
npm start   # behind a TLS-terminating reverse proxy that sets X-Forwarded-For
```

### Costs

Vercel Hobby and Resend's free tier are enough for a personal site's traffic, though their terms change, so check current pricing. No other paid services are used.

## Security notes

- Security headers (CSP, HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP) are set in `next.config.ts`.
- The CSP allows `'unsafe-inline'` for scripts because statically prerendered Next.js pages use inline hydration scripts. A nonce-based CSP would force every page to render dynamically. Everything else is restricted to `'self'`.
- The contact endpoint applies a same-origin check, a 16 KB body cap, schema validation with length limits, control-character stripping, a honeypot, a fill-time check and per-IP rate limiting (5 requests per 10 minutes).
- **The rate limiter is in-memory and per instance.** On serverless hosting each instance keeps its own counter, so treat it as a speed bump. For stronger protection use a shared store (e.g. Upstash Redis) or a platform firewall rule. The client IP comes from `X-Forwarded-For`, which is only trustworthy behind a proxy that overwrites it, as Vercel and most managed hosts do.
- No secrets are committed. Only `NEXT_PUBLIC_SITE_URL` reaches the browser, and an e2e test checks client bundles for server variable names.

See [`docs/qa-report.md`](docs/qa-report.md) for test results and known limitations.
