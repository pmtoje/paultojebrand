# Post-Launch Roadmap

## Before launch (blocking)

1. Paul answers `research/open-questions.md`, especially current role, project roles and outcomes, education, and the GOSA feature.
2. Verify the LinkedIn and Medium content against the live pages. They could not be fetched during the build.
3. Set the production domain (`NEXT_PUBLIC_SITE_URL`) and the contact variables. Send a real test message.
4. Approve, edit or remove each draft principle.
5. **Supply photographs** (see `research/visual-assets.md`): one landscape and one portrait-orientation professional photo, plus any approved project photos. This is the single biggest remaining improvement to the site's personal presence.
6. Confirm how the GOSA role should be described (open question 18).
7. Follow `docs/social-integration.md` to point every profile back at the site.

## First 30 days

- Publish the first essay in the proposed **"Systems for the Last Mile"** series. *A draft, "Writing the Rulebook First", is in `content/writing/` awaiting Paul's approval (open question 22).*
- Fill in the agency banking case study once disclosure is cleared: role, regions and approved metrics.
- Add a shared-store rate limiter (e.g. Upstash) or a Vercel firewall rule for `/api/contact`.
- Register the site in Google Search Console and Bing Webmaster Tools, and submit the sitemap.
- Add the site URL to the LinkedIn, Medium and GitHub profiles. That cross-link also strengthens identity verification.

## 1–3 months

- Publish one essay a month, and cross-post to Medium with the canonical URL pointing at the site.
- Publish venture entries (DKTA, Wakeel, ALTBOX/Altphones, StitchWorks) as each is confirmed, with an honest stage label.
- ~~Add an RSS/Atom feed for writing.~~ Done: `/feed.xml` (Atom), now covering Perspectives.
- Speaking & media kit: done at `/speaking`, with bios in 50, 100 and 250 words, topics and a downloadable kit. Still needs a portrait and Paul's approval of the photo terms (open question 21).
- Optional, privacy-respecting analytics with disclosure, e.g. Vercel Web Analytics, which is cookieless.

## 3–12 months

- Speaking and media page, once there are engagements to list.
- Newsletter sign-up for the essay series, with explicit consent and a double opt-in provider.
- Case studies with approved photography from projects.
- Review positioning annually against new work, and update `research/brand-strategy.md`.
