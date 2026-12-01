# Content maintenance guide

Everything on the site is plain files in this repository. Edit them on GitHub (the pencil icon) or locally, then commit. The host rebuilds the site automatically. You don't need a CMS login.

## Where things live

| To change… | Edit |
|---|---|
| Hero lines, introduction, fields, speaking topics, ways to work together | `content/site.ts` |
| First-person drafts (How I think, What comes next, Becoming Paul, Beyond the Work) | `content/site.ts` → `draftCopy` |
| Biographies (about 50, 100 and 250 words) | `content/bio.ts` |
| Case studies and venture candidates | `content/projects.ts` |
| What I believe (principles) | `content/principles.ts` |
| Articles, LinkedIn posts, X threads, notes | `content/perspectives/*.md` (see the README in that folder) |
| Photographs | `content/photography-manifest.json` plus originals in `assets-original/photography/` |
| Photo terms and past appearances | `content/media-kit.ts` |
| Social profile links | `content/site.ts` → `socialProfiles` (only accounts marked Confirmed in `research/social-accounts.md`) |

## Approving drafts

Anything marked `approval: "pending"` shows in **preview** builds with an "Awaiting confirmation" label and is **hidden in production**. To publish it, change it to `"approved"`. For perspectives, set `state: published`.

Record each decision in `research/claim-register.md`: what was approved, by whom, and when.

## Publishing a perspective

1. Create `content/perspectives/my-slug.md` with the frontmatter shown in `content/perspectives/README.md`.
2. Use `state: draft` while writing, `review` when it's ready for a read-through, then `published`. Use `scheduled` with `publishAt: "YYYY-MM-DD"` to have it go live on the first build on or after that date.
3. For a piece first published elsewhere (Medium, LinkedIn, X), set `canonicalPlatform` and `canonicalUrl`. The page then links to the original and tells search engines the original is canonical.

The writing feed (`/feed.xml`), sitemap, category pages, related pieces and share images all update automatically.

## Adding or replacing photographs

1. Put the original in `assets-original/photography/`. This folder is private and never committed.
2. Add or update its entry in `content/photography-manifest.json`: the alt text (describe what is actually in the frame), the caption, focal points (`"x% y%"` for desktop and for mobile), and an optional `crop` to remove interface elements or private details.
3. Run `npm run photos`. It converts HEIC files, applies the EXIF orientation, strips all metadata including GPS, and writes AVIF and WebP files at 480, 768, 1200 and 1920px (never upscaling), plus a thumbnail and a 1200×630 share crop.
4. Photos with open checks are written to `public/images/_review/`, which is **git-ignored**, because the repository is public. They show (labelled) only in local preview builds.
5. Clear the checks: empty `outstanding`, and set `thirdPartyConsent` to `"not-required"` or `"obtained"`. Then run `npm run photos` again, which moves the photo into the published folders.
6. Commit the manifest and the new files in `public/images/`.

Never publish a photo of other people without their consent. For children, that means a guardian's or the school's consent.

## Adding a case study

Copy an existing entry in `content/projects.ts`. Fill in only the sections you can support with evidence. Leave the rest as `null`, and they appear under "Still being documented". Credit organisations and teams in `credits`. Never add a metric without a public source.

## Before every launch

Run `npm run check`, which covers type checks, lint, unit tests and the build. Then run `npm run test:e2e`. See `docs/deployment.md`.
