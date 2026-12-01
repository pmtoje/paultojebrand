# Social Account Verification Register

Rules applied:

- **Confirmed:** several consistent indicators, or Paul himself identifying the account. Linked on the site.
- **Probable:** strong evidence but not conclusive. Needs Paul's approval first.
- **Unconfirmed:** a name match or similarly thin evidence. Excluded.

A matching name, photo or location is never treated as proof.

| Platform | Display name | Handle | URL | Evidence | Contradictions | Classification | Linked on site? |
|---|---|---|---|---|---|---|---|
| LinkedIn | Paul Toje | `paul-toje-61a90b107` | https://ng.linkedin.com/in/paul-toje-61a90b107 | Paul named this as his profile in the brief. The ZoomInfo aggregator (S8) links to the same URL and lists the same employer (Sterling Bank, agency banking). | None found. Page contents could not be read directly. | **Confirmed** (first-person) | Yes |
| Medium | Paul Toje | `@pmtoje` | https://medium.com/@pmtoje | Paul named an article on this account in the brief. The handle matches his GitHub handle. The account name shows as "Paul Toje". | One index snippet attributes a "part-time digital marketer… brainastro.com" bio to the profile, and another source suggests that bio belongs to someone else. See open questions. | **Confirmed** (first-person) | Yes |
| GitHub | (none set) | `pmtoje` | https://github.com/pmtoje | It is the authenticated owner of the repository this website lives in, and the handle matches Medium `@pmtoje`. | Profile has no name or bio. | **Confirmed** | Yes. Paul can remove it in `content/site.ts` if he prefers not to show it. |
| X / Twitter | — | — | — | No account found under "Paul Toje" or "pmtoje". `@tojeofficial` is a different person (a singer). `@Paultje_NL` is unrelated. | — | Not found | No |
| Facebook | — | — | — | Index returned no match. Facebook is mostly not indexed without a login. | — | Not found | No |
| Instagram | (not seen) | `its_paultoje` | https://www.instagram.com/its_paultoje/ | Named as a candidate in the redesign brief. Paul's own Google Drive holds a 2016 screenshot of a post by `its_paultoje` that shows his photograph and the caption "Can't wait to tell the world my story" (IMG_1178.PNG, round 3). | The profile page itself could not be opened (network policy), so its current owner, name and bio are unverified. Accounts can be renamed or transferred. `tojeofficial` is a different person. | **Probable** | No. Linked once Paul confirms it is his and wants it shown. |
| TikTok | — | — | — | No match. `@tojeofficial` is the singer. | — | Not found | No |
| YouTube | — | — | — | No match. `@tojeofficial` is the singer. | — | Not found | No |
| Threads | — | — | — | No match. | — | Not found | No |
| Personal blog | — | — | brainastro.com (from the disputed Medium snippet) | Single, disputed snippet. | Ownership unclear. | **Unconfirmed** | No |

## Posts reviewed for themes

Only titles and snippets were available, not full text:

1. **"Innovation: The Key to Nigeria's Development"** (18 Feb 2023). Original piece. Theme: innovation as a lever for national development.
2. **"The politics of the corporate world."** (3 Mar 2023). Original essay. Theme: politics, lobbying and bureaucracy as sources of friction inside organisations.
3. **May 2020 post on Christianity in Nigeria.** Mostly reproduces someone else's text, with a short framing line. Treated as a repost, not a statement of Paul's own views. **Not** used to infer his faith or beliefs.

The recurring themes I can support with evidence are **innovation and national development**, **how organisations actually work** (institutions, incentives and bureaucracy) and **building practical systems** (the GOSA repository). I have not built any personality or values profile beyond this.

## Round 2 (redesign): what was and wasn't possible

- Every social platform host was **unreachable** from the build environment (network policy). No profile pages, posts, captions or photos could be opened. See `sources.md`, round 2.
- Search-index queries for Facebook, Instagram, X, TikTok, YouTube, Threads, podcasts and conferences found **no account or appearance attributable to Paul**. The search tool also declined some full-name person searches on privacy grounds.
- The **GitHub** account's avatar is GitHub's default generated identicon, not a photograph.
- The classifications above therefore stand. Three accounts are **Confirmed** (LinkedIn, Medium, GitHub), there are **no Probable accounts**, and nothing new is Unconfirmed.

This does **not** mean Paul has no Facebook, X or Instagram presence. It means none could be found or verified from here. If they exist, Paul should send the exact URLs.

## Paul to-do

If Paul has accounts on X, Instagram, Facebook or elsewhere that he wants listed, he should send the exact URLs. They can then be added to `content/site.ts` under `socialProfiles`.

## Round 3 (1 December 2026)

| Platform | URL | Verification method | Result | Accessed |
|---|---|---|---|---|
| LinkedIn | ng.linkedin.com/in/paul-toje-61a90b107 | Direct fetch | Blocked by network policy (proxy 403, DNS refusal through the fetch agent) | 1 Dec 2026 |
| Medium | medium.com/@pmtoje | Direct fetch | Blocked by network policy | 1 Dec 2026 |
| Instagram | instagram.com/its_paultoje | Direct fetch, plus the owner's own archive screenshot (Google Drive) | Page blocked. Screenshot evidence supports ownership in 2016 (Probable). | 1 Dec 2026 |
| GitHub | github.com/pmtoje | Direct fetch | Loaded. No name, bio or links set. Nine public repositories, including GOSA, ARAF, paultojebrand, Stitch-works, Wakeelboost and TID-mapping. | 1 Dec 2026 |
| Google Photos album | photos.app.goo.gl/P9TaqiEEAqdDYAb9A | Direct fetch | Blocked by network policy | 1 Dec 2026 |
| X, Facebook | — | Not guessed | No handle supplied. None added. | — |

**Reuse restrictions:** nothing from LinkedIn, Medium or Instagram is republished. Medium essays are linked, not copied (open question 17). The 2016 Instagram photograph is used from Paul's own archive copy, cropped to remove other users' names.

**GitHub repositories as leads.** The repository names ARAF, Stitch-works and Wakeelboost match venture candidates in the brief. A repository name alone doesn't establish what the product is, its stage or Paul's role, so those entries stay pending.

**To complete verification,** Paul can (a) confirm Instagram `its_paultoje` and say whether to list it, (b) send exact X and Facebook URLs if he wants them listed, or (c) ask for the environment's network policy to allow linkedin.com, medium.com and instagram.com so the profiles can be read directly.
