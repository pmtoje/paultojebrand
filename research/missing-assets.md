# Missing assets and photo clearances

Updated 1 December 2026. Source of truth: `content/photography-manifest.json`.

## How the originals were obtained

| Route | Result |
|---|---|
| Local project and container | No photographs of Paul anywhere. |
| Google Photos album (`photos.app.goo.gl/P9TaqiEEAqdDYAb9A`) | **Blocked.** The environment's network policy refuses the host. Not retried or bypassed. |
| Google Drive folder **"Meeeee"** (owner: Paul's Google account) | **Retrieved** through the authorised Google Drive connector attached to this session. All 10 approved originals were downloaded by file ID, read-only. Nothing in Drive was changed. |

Only the ten files named in the brief were downloaded at first. On 1 December 2026 the owner asked for the rest of the folder to be reviewed. The passport photograph and three WhatsApp screenshots were deliberately **not opened**. The other 23 images were reviewed (see "Folder review" below).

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
| Additional professional portraits ×4 | not supplied | No | No studio portraits were found in the folder. The green-kaftan portrait (20220220_091420) is proposed as the hero instead. |

**Update, 1 December 2026:** Paul confirmed that the four photos with other people in them may be published, so they are now in the public folders, with no one named. Before that, derivatives of photos awaiting consent were kept in the git-ignored `public/images/_review/`, so they are never committed. The same goes for preview screenshots that show them (`qa/screenshots/preview/`).

## Folder review (1 December 2026)

**Approved (1 December 2026):** nine photos of Paul alone, proposed in the folder review and approved by Paul. They are published, and the green-kaftan portrait is now the homepage hero, shown at a closer crop (`heroMagnify`).

| Photo | Original | Placement | Note |
|---|---|---|---|
| Full-length portrait, green kaftan | 20220220_091420.jpg | **Homepage hero**, press photo | Strongest portrait in the folder. Shown at a closer crop in the hero. |
| Candid office portrait (companion) | IMG_0280.HEIC | Press photo | Taken moments before IMG_0281 |
| White kaftan, patterned cap | 20211003_094839.jpg | Beyond the Work: culture | — |
| Black agbada, gold cap | 20211218_125617.jpg | Beyond the Work: culture | Number plates behind him are covered |
| Celebration, white agbada | IMG_3568.JPG | Beyond the Work: culture | Cropped to remove another guest |
| Seated in a lounge | IMG_2355.HEIC | Beyond the Work: on the move | Cropped to remove a branded shelf |
| Airport departure hall | IMG_3190.HEIC | Beyond the Work: on the move | Cropped to remove a billboard with a phone number and email |
| Poolside | IMG_0444.HEIC | Beyond the Work: on the move | Cropped to remove a sportswear logo |
| Archive: "Monday morning. We conquer this week." | IMG_1098.PNG | About: Becoming Paul | Paul's own Instagram post. The interface and other usernames are cropped away. Date not visible. |

**Not proposed:**
- Photos with other identifiable people: 20220417_114304 and 114307 (with a child), IMG_4050, IMG_4055, IMG_1679, IMG_1744, FB_IMG_1610315058431, 20210124_100439, FB_IMG_1573151782581, FB_IMG_1573202058426 and FB_IMG_1573202051207. Each would need consent, and the last is a private moment that shouldn't be published.
- IMG_1109: a duplicate of IMG_5740.
- IMG_3567: a screenshot of someone else's story, showing their name (and a lower-quality copy of IMG_3568).
- IMG_5933, 20210701_153032 and 20211101_204302: casual selfies, too low-resolution or weak for the site.

## To clear a photograph

1. Record the consent or decision (who, when, how) in `research/claim-register.md`.
2. In the manifest, set `thirdPartyConsent` to `"obtained"` and remove the cleared lines from `outstanding`.
3. Run `npm run photos` (it moves the photo out of `_review/`), commit, and rebuild. The layouts already hold a place for each photo.

## Supplied directly (1 December 2026)

| Photo | Use |
|---|---|
| IMG_4350, studio portrait | **Homepage hero** (primary cover photo) and press photo |
| Eight photos from the Mission to Mangu camp visit (IMG_1043, 1041, 1033, 0950, 0938, 0999, 0991, 0989) | Mission to Mangu case study, Impact page and homepage. Published with the permission of the community leaders at the camp. |
| 20-second video from the camp | Mission to Mangu case study. Re-encoded to 720p (5.9 MB), metadata stripped, loads only when played. |

Left out: IMG_1042 (near-duplicate), IMG_0996 (tilted), and IMG_0937, IMG_0933 and IMG_0944, which show a legible car number plate.

## Still wanted

- Any approved project photographs, such as Bordo Village or agency banking fieldwork, with consent from the people in them.
- A landscape photograph of Paul for wide compositions. Every approved photo of him alone is portrait-oriented.
