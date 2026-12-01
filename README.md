# paultoje.com

The official personal website of Paul Toje, "The Institution Builder". It is built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4. All content lives in version-controlled files, so there is no CMS, database, cookies or tracking.

**Start here:** [`PROJECT_STATUS.md`](PROJECT_STATUS.md) covers what's done, what's waiting on Paul, decisions and limits. The design system is in [`docs/design-system.md`](docs/design-system.md). To edit content, see [`docs/content-guide.md`](docs/content-guide.md). To deploy, see [`docs/deployment.md`](docs/deployment.md).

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
| `npm run photos` | Process originals in `assets-original/photography/` into `public/images/` (see the content guide) |
| `npm run qa:screenshots -- <url> <dir>` | Full-page screenshots at desktop, tablet and phone sizes, in light and dark |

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
app/                   Routes: / about work perspectives impact beyond-the-work speaking contact privacy
  api/contact/         Contact form endpoint (POST)
  feed.xml/            Atom feed of perspectives
  speaking/media-kit.txt  Downloadable plain-text media kit
components/            Presentational and client components (brand/, visuals/, Photo, Lightbox, ThemeToggle…)
content/               All copy and data. Edit content here, not in components.
  site.ts              Positioning, hero, navigation, topics, first-person drafts, confirmed profiles
  bio.ts               Biographies (50, 100 and 250 words)
  projects.ts          Case studies and venture candidates
  principles.ts        What I believe (drafts)
  perspectives/*.md    Articles and posts (see the README in that folder)
  photography-manifest.json  Every photograph: alt text, captions, focal points, consent and approval
assets-original/       Private originals (git-ignored, never served)
lib/                   Loaders, visibility rules, photos, SEO, feed, contact logic
public/images/         Processed photos (portraits, career, community, culture, lifestyle, archive, social) and work screenshots
scripts/               Photo pipeline, screenshot capture, map generator, GOSA screenshot importer
research/              Claims, sources, social accounts, missing assets, open questions, brand strategy
docs/                  Design system, content guide, deployment, QA and security report, roadmap
qa/                    Screenshots (before, after, comparisons) and the design review
tests/unit, tests/e2e
```

## Editing content

See [`docs/content-guide.md`](docs/content-guide.md). In short, anything marked `pending` (or a perspective that isn't `published`) shows in preview builds with a label and is hidden in production. Photos publish only once their checks in the manifest are cleared.
