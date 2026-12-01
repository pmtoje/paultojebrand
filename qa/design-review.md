# Visual design review

Scored from rendered screenshots taken on 1 December 2026. The review used preview-build screenshots, which include photos awaiting consent and are therefore kept locally in the git-ignored `qa/screenshots/preview/`. The committed set in `qa/screenshots/after/` comes from the production build and contains only cleared photos. Every score below comes from looking at the actual pages at 1440px (desktop), 834px (tablet) and 390px (phone), in light mode and, for selected pages, dark mode. It is an internal judgement, not an external award.

Before and after: `qa/screenshots/compare-desktop-home.jpg`, `compare-mobile-home.jpg` and `compare-desktop-about.jpg`. The "before" set is version 2 of the site, built from the previous commit.

## Rubric (100 points)

| Criterion | Points | What earns them |
|---|---|---|
| Originality | 15 | Doesn't read as a template, SaaS page or CV. Has a recognisable signature. |
| Typography | 15 | Hierarchy, scale, rhythm, line length, italics used with intent |
| Photography | 15 | Real images, sound crops, focal points, sequencing, no text over subjects |
| Composition | 15 | Grid discipline, asymmetry, whitespace, editorial pacing |
| Responsiveness | 10 | Deliberate phone and tablet compositions |
| Accessibility | 10 | Contrast in both themes, focus, semantics (axe and Lighthouse) |
| Performance | 10 | Lighthouse mobile, LCP, CLS |
| Brand alignment | 10 | Credible "institution builder". Evidence-led, not boastful. |

## Scores

| Page | Orig. | Type | Photo | Comp. | Resp. | A11y | Perf. | Brand | **Total** |
|---|---|---|---|---|---|---|---|---|---|
| Home | 12 | 14 | 12 | 13 | 9 | 10 | 8 | 10 | **88** |
| About | 12 | 14 | 13 | 12 | 9 | 10 | 8 | 9 | **87** |
| Work index | 11 | 13 | n/a → 10* | 12 | 9 | 10 | 8 | 10 | **83** |
| Case study (GOSA) | 12 | 14 | 12 | 13 | 9 | 10 | 7 | 10 | **87** |
| Perspectives index | 11 | 14 | n/a → 10* | 12 | 9 | 10 | 9 | 9 | **84** |
| Article | 12 | 15 | n/a → 10* | 13 | 9 | 10 | 9 | 10 | **88** |
| Impact | 12 | 13 | 12 | 13 | 9 | 10 | 8 | 10 | **87** |
| Beyond the Work | 13 | 14 | 13 | 13 | 9 | 10 | 8 | 9 | **89** |
| Speaking | 11 | 13 | 11 | 12 | 9 | 10 | 8 | 10 | **84** |
| Contact | 11 | 13 | n/a → 10* | 12 | 9 | 10 | 9 | 9 | **83** |

\* Pages with no photography by design are scored 10 out of 15 on that line, so they are neither rewarded nor punished for it.

## What was fixed after looking at the screenshots

| Round | Seen | Fix |
|---|---|---|
| 1 | The 104px hero headline wrapped each phrase onto two lines, giving six heavy lines | 81–88px over eight columns, so each phrase holds one line |
| 1 | Section folios floated down beside the standfirst, not the headline | Top-aligned folios |
| 1 | Placeholder text vanished on forest sections | Inverse-aware placeholder colours |
| 2 | Beach photo is portrait: a 21:9 crop would cut Paul out | Full portrait frames in staggered layouts. The sky is the negative space. |
| 2 | Beyond the Work text overlapped the coffee caption | Text moved into the photo's column |
| 2 | Undersized hero portrait left a dead gap under the headline | 3:4 portrait. The minimum hero height was removed. |
| 2 | "Awaiting" labels unreadable on forest | Badges with their own background |
| 3 | The drop cap landed on the italic series line, not the essay | Drop cap applies to the first real paragraph |
| QA | Mobile menu unusable: the header's backdrop blur trapped the fixed drawer inside it | Drawer moved outside the header |

## Honest weaknesses

- **Above the fold is quieter than version 2.** Version 2 opened on a full forest hero with product screenshots. Version 3 opens on ivory with a real portrait. That's deliberate (Kinfolk/FT restraint, a person first), but a visitor expecting spectacle may find it understated. A commissioned landscape portrait would let the hero go full-bleed and lift it.
- **The approved portraits are informal phone photographs.** They are authentic and well-lit enough, but the hero would benefit from one of the four professional portraits mentioned in the brief (not yet supplied).
- **Work candidates (preview only)** repeat a hatched typographic plate six times. That's fine as a preview signal, but they need real imagery or a lighter listing once confirmed.
- **Speaking and Contact are functional rather than memorable.** They need real appearances and press photographs to come alive.
- In production, the Becoming Paul sequence shows only one of its three archive photos until consent arrives, leaving the row unbalanced.
- Scores of 83–89 mean good and coherent, not yet exceptional. The remaining distance is mostly photography and confirmed content, not code.
