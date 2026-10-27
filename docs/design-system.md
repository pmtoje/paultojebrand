# Design System: "The Modern Institution Builder"

## Why the first version looked weak

Diagnosed from the rendered pages and the CSS, not assumed:

| Problem | Cause in the code | Fix |
|---|---|---|
| Narrow, document-like pages | `max-w-6xl` (1152px) container on 1440px screens, and a narrow 3xl container for long text | `.wrap`: max 1440px with fluid gutters `clamp(1.25rem … 5rem)`. Long text is constrained per element, not per page. |
| Tiny type | Body copy and cards at 14–16px; h1 capped at about 60px | Fluid scale from `--text-display` (60→184px) to `--text-body` (17px); leads at 19–24px |
| Monotony | One card pattern repeated in every section | Distinct layouts per section: full-bleed dark feature, split artwork, map, timeline rail, typographic covers |
| No imagery | No authorised photos, so a "PT" monogram stood in | Genuine GOSA product screenshots, a factual map, original diagrams (see `research/visual-assets.md`) |
| Quiet type | Newsreader is a reading face, not a display face | Fraunces (optical-size axis) for display and editorial text, Inter for UI |
| Footer was the only bold block | Light sections everywhere else | Alternating deep-forest and ivory sections throughout |

## Three directions considered

1. **The Modern Institution Builder** (chosen). Editorial serif at poster scale, deep forest and ivory sections, real product imagery, factual maps and diagrams, a gold "system line" motif. It fits the evidence (systems, institutions, finance) and stays credible.
2. **Ledger.** Swiss grid, monospace figures, financial-statement aesthetic. Distinctive, but cold, and it reads as a fintech product page rather than a person.
3. **Lagos Modern.** Saturated colour blocks and textile-inspired pattern. Memorable, but harder to keep serious for banking audiences, and it risks decorative cliché.

## Tokens (`app/globals.css`)

| Token | Value | Use |
|---|---|---|
| `--ivory` / `--paper` | #f4efe4 / #fbf8f1 | Light grounds |
| `--ink` / `--ink-soft` | #17191c / #4d5157 | Text (`ink-soft` is about 7:1 on ivory) |
| `--forest-950…500` | #0b1f17 → #2f6049 | Dark sections, primary actions |
| `--gold-lite` | #dcc08a | Text and accents on forest (about 9:1) |
| `--gold-ink` | #7a5c22 | Small gold text on ivory (about 5:1) |
| `--gold-line` | #a07a38 | Rules, large numerals (3.4:1, large text only) |
| `--clay` | #c0603b | Markers and the full stop in the name. Never body text. |

**Type:** `.display` (Fraunces 380, −0.035em, line-height 0.92), `.headline` (Fraunces 400, −0.02em), `.eyebrow` (Inter 600, 0.16em uppercase, with a leading rule), `.lead`, `.prose-editorial` (Fraunces 360 at 18–21px, line-height 1.65). The italic face loads separately and is not preloaded.

**Signature:** the *system line*, a gold rule with a gold and a clay node (`.node-line`), placed under heroes and above the footer. Eyebrows repeat it in miniature.

## Components

| Component | Purpose |
|---|---|
| `PageHero` | Dark opener for inner pages with an optional visual |
| `SectionIntro` | Large index numeral, eyebrow and oversized headline |
| `BrowserFrame`, `PhoneFrame`, `DeviceFigure` | Genuine screenshots in device chrome, with captions |
| `ProjectCover` | Art-directed visual per project: product composite, agent-network art or map |
| `NigeriaMap` | Natural Earth outline, halftone texture and place markers |
| `AgencyDiagram` | Explanatory bank → agents → communities model |
| `IntersectionDiagram` | Four fields overlapping |
| `Timeline` | Verified milestones: horizontal on desktop, vertical on mobile |
| `PortraitSlot` | Shows the authorised portrait when set, a labelled placeholder in preview, nothing in production |
| `WritingCover` | Typographic cover built from the real title, coloured by category |
| `ButtonLink` | Pill buttons: `primary`, `outline`, `gold`, `ghostLight` |

## Image rules

1. Never show a photo implying Paul was present or involved unless he supplied or approved it.
2. Screenshots are captioned "Demo data: all people and figures are fictional."
3. Maps mark only places the sources support. Bordo itself is not pinned, because its coordinates aren't published.
4. Diagrams state that they are explanatory and contain no project data.

## Responsive behaviour

Breakpoints are Tailwind's defaults. The layout switches to a 12-column grid at `lg` (1024px). The navigation collapses below `lg` into a full-screen numbered menu with 44px+ targets. The hero name is one line from `sm` and wraps naturally on phones. Every route is tested for horizontal overflow at 1280px and on a Pixel 7.
