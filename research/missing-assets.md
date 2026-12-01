# Missing assets and photo clearances

Updated 1 December 2026. Source of truth: `content/photography-manifest.json`.

## How the originals were obtained

| Route | Result |
|---|---|
| Local project and container | No photographs of Paul anywhere. |
| Google Photos album (`photos.app.goo.gl/P9TaqiEEAqdDYAb9A`) | **Blocked.** The environment's network policy refuses the host. Not retried or bypassed. |
| Google Drive folder **"Meeeee"** (owner: Paul's Google account) | **Retrieved** through the authorised Google Drive connector attached to this session. All 10 approved originals were downloaded by file ID, read-only. Nothing in Drive was changed. |

Only the ten files named in the brief were downloaded. The folder holds **27 further images** that are not on the approved list (including a passport photograph). They were not opened, downloaded or used.

The originals sit in `assets-original/photography/`, which is git-ignored and never served. Several files named `.HEIC` or `.PNG` are actually JPEG data, so the pipeline identifies formats from the file contents. None of the originals carried GPS data. All EXIF and other metadata is stripped from every published derivative, and a unit test confirms this.

## Status of each photograph

| Photo | Original | Publishes in production? | Outstanding |
|---|---|---|---|
| Natural professional portrait | IMG_0281.HEIC | **Yes** | None |
| School engagement | 20200122_082205.jpg | No | Identifiable young children: guardian or school consent, or a privacy-preserving version. School, programme and Paul's role must be confirmed. |
| Institutional visit | IMG-20210304-WA0002.jpg | No | Consent of the four other identifiable people. The institution, participants and purpose are not named until verified. |
| The 2016 story | IMG_1178.PNG | **Yes** | None. Caption and date (2 November 2016) verified against the original. The crop removes the phone interface and other users' names. |
| Relaxed coffee portrait | IMG_3569.JPG | **Yes** | None. Cropped to remove a bag carrying an employer's logo. |
| Traditional attire | IMG_0549.HEIC | **Yes** | Optional: Paul's own words on the attire and occasion. |
| Beach photograph | IMG_2946.HEIC | **Yes** | Note for Paul: the T-shirt shows a church name (see open question 11 on faith). |
| Professional group photograph | IMG_1118.JPG | No | Consent of six identifiable colleagues. |
| Earlier office portrait | IMG_5740.JPG | **Yes** | Optional: the year, so it can sit on the timeline. |
| Shared meal | FB_IMG_1575268132591.jpg | No | Consent of the two other identifiable people. |
| Additional professional portraits ×4 | not supplied | No | **Missing.** Paul to say which files they are, or send them. The homepage hero uses IMG_0281 until then. |

**The repository is public.** Derivatives of the four photos awaiting consent are kept in the git-ignored `public/images/_review/`, so they are never committed. The same goes for preview screenshots that show them (`qa/screenshots/preview/`).

## To clear a photograph

1. Record the consent or decision (who, when, how) in `research/claim-register.md`.
2. In the manifest, set `thirdPartyConsent` to `"obtained"` and remove the cleared lines from `outstanding`.
3. Run `npm run photos` (it moves the photo out of `_review/`), commit, and rebuild. The layouts already hold a place for each photo.

## Still wanted

- The four professional portraits, at 2400px or larger.
- Any approved project photographs, such as Bordo Village or agency banking fieldwork, with consent from the people in them.
- A landscape photograph of Paul for wide compositions. Every approved photo of him alone is portrait-oriented.
