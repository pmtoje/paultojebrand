# PROJECT_STATUS

**PaulToje.com, version 3: "The Institution Builder".** Status as of 1 December 2026.

**Overall: built and tested, ready for Paul's review in a preview deployment. Not yet ready for public launch.** The launch blockers below need Paul's decisions or files. None of them needs more engineering.

---

## 1. Completed

| Deliverable | Where |
|---|---|
| Complete redesign: new identity, information architecture and every page rebuilt | `app/`, `components/` |
| Light and dark themes, with system default, a switch and a stored choice | `app/globals.css`, `components/ThemeToggle.tsx` |
| Design system: tokens, type scale, PT monogram and wordmark, components | `docs/design-system.md` |
| Photography pipeline (HEIC, EXIF orientation, metadata strip, AVIF and WebP at 480, 768, 1200 and 1920px, focal points, crops, share crops) | `scripts/process-photos.mjs`, `scripts/lib/photo-pipeline.mjs` |
| Ten approved originals retrieved from Paul's Google Drive ("Meeeee") and processed. Six are cleared to publish. | `content/photography-manifest.json` |
| Missing-assets report | `research/missing-assets.md` |
| Social profile register (round 3) | `research/social-accounts.md` |
| Claims register (C29 to C33 added) | `research/claim-register.md` |
| Editorial system for Perspectives (Markdown; draft, review, scheduled and published states; search, categories, featured piece, reading progress, sources, author box, sharing, Open Graph images, Atom feed) | `content/perspectives/`, `lib/perspectives.ts` |
| Work index and case studies on a consistent framework (context, challenge, insight, contribution, approach, outcome, lessons), with honest status labels and credits | `content/projects.ts`, `app/work/` |
| New pages: Impact, Beyond the Work, Speaking & media kit (bios in 50, 100 and 250 words, topics, press photos, invitation form, downloadable kit) | `app/impact`, `app/beyond-the-work`, `app/speaking` |
| Contact with six enquiry purposes. Server validation, spam protection, rate limiting, secure delivery. | `lib/contact.ts`, `app/api/contact` |
| SEO: unique titles and descriptions, canonicals, sitemap, robots, Person / WebSite / ProfilePage / Article / Breadcrumb JSON-LD, share images, feed, redirects from old URLs | `lib/seo.ts`, `app/sitemap.ts`, `next.config.ts` |
| Automated tests: 55 unit, 106 end-to-end (both themes, preview and production builds) | `tests/` |
| Real screenshots, a before-and-after comparison and a scored design review | `qa/screenshots/`, `qa/design-review.md` |
| Performance, accessibility and security report | `docs/qa-report.md` |
| Deployment documentation and content maintenance guide | `docs/deployment.md`, `docs/content-guide.md` |

## 2. Launch blockers (Paul)

1. **Review a preview deployment** and approve, edit or reject each item marked "Awaiting confirmation" or "Draft for Paul's approval".
2. **Domain and contact inbox.** Set `NEXT_PUBLIC_SITE_URL` and the three contact variables, then send a real test message.
3. **Photo consent.** Four photographs show other identifiable people (the school children, the institutional visit, the group selfie and the shared meal). Each needs consent, or stays unpublished.
4. **Approve or reject the nine proposed photos** from the folder review (`research/missing-assets.md`), including the green-kaftan portrait as the new homepage hero. No studio portraits were found. Commissioning a professional shoot would lift the site most.
5. ~~Current role and title~~ Done: Technical Product Manager, Strategy & Innovation, The Alternative Bank.
6. **Shared rate limiter** for the contact endpoint on the chosen host.

## 3. Approvals waiting

| Item | File | Default |
|---|---|---|
| Hero and positioning copy (from the brief) | `content/site.ts` | Published (owner-supplied) |
| How I think · What comes next · Becoming Paul reflection · Beyond the Work intro | `content/site.ts` → `draftCopy` | Hidden in production |
| Principles ("What I believe") | `content/principles.ts` | Hidden |
| Essay "Writing the Rulebook First" | `content/perspectives/writing-the-rulebook-first.md` | `state: review` (hidden) |
| Confirmed work: ARAF, Pay with ARAF, WakeelBoost, Wakeel, AltBox/AltShops hub, StitchWorks, DKTA, LendTrack and Blindside websites | `content/projects.ts` | **Published**. Bank clearance granted 1 Dec 2026. Roles still needed for Wakeel, StitchWorks and DKTA. |
| Credit360 (no description yet) and the Mangu(?) project | `content/projects.ts` / open question 26 | Hidden or not yet added |
| Education and agency-banking title | `content/bio.ts` | Hidden |
| Photo usage terms | `content/media-kit.ts` | Hidden |
| Instagram `its_paultoje` (Probable) | `research/social-accounts.md` | Not linked |
| Nine proposed photos from the folder review | `content/photography-manifest.json` | Preview only. Kept out of the repository. |

## 4. Decisions made (and why)

- **Kept Next.js, Markdown and TypeScript content** rather than adding a headless CMS. The site is small and the content is versioned. There's no login to secure, and editing on GitHub is enough. MDX wasn't needed: Markdown with frontmatter covers articles, and pages are composed in code.
- **Newsreader and Inter**, as the brief suggested. The roman uses the optical-size axis for headline quality. The italic is a lighter file and loads only when needed. Neither font is preloaded, which improves mobile LCP by about 0.6–1s at the cost of a brief font swap.
- **First-person voice** on the homepage, as in the brief's copy. Factual sections stay in the third person, and first-person reflections stay drafts until Paul approves them.
- **"Ventures" and "Principles" merged** into Work and About, as the brief's navigation implies. Old URLs redirect.
- **The beach photo is portrait**, so the cinematic composition uses the full frame, not a 21:9 crop that would cut Paul out.
- **The coffee photo is cropped** to remove an employer-branded bag. **The 2016 screenshot is cropped** to remove the phone interface and other users' names.
- **Only the ten approved files** were downloaded from Drive. The other 27 images in the folder, including a passport photograph, were not opened.
- **Reveal animations move but don't fade.** Fading left content below the fold at low contrast.

## 5. Known limitations

See `docs/qa-report.md` → *Known issues*. In short: mobile performance is 86–97 in Lighthouse's slow-4G simulation (LCP 2.1–3.8 s), below the ≥90 / ≤2.5 s targets on some pages. Rate limiting is in memory. Social profiles couldn't be read (network policy). The site hasn't been checked on a real iOS device. The design review scores pages at 83–89 out of 100: the remaining gap is professional photography and confirmed content.

## 6. Not done (out of scope or blocked)

- **Newsletter** (optional in the brief). It needs a double opt-in provider and Paul's consent wording. Not built.
- **Analytics.** None is installed. If wanted, use a cookieless option and update the privacy notice.
- **Downloadable résumé.** None has been supplied, so the site says one is available on request.
- **Public deployment.** Deliberately not done. It waits for Paul's approval.
