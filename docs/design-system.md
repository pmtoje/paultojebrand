# Design system: "The Institution Builder"

*African sophistication meets global editorial practice.* Version 3, December 2026.

The site should read like a well-edited magazine profile of someone who builds things: typographic, quiet, evidence-led and warm. It should not look like a SaaS page, a CV template or a luxury advertisement.

## Principles

1. **Type does the heavy lifting.** One serif at poster scale, one sans for function. No decorative icons.
2. **Real photographs only, never as filler.** Photos are presented as plates with numbers and captions. Personal photographs are never used as evidence of projects.
3. **Evidence is a design element.** Dated ledgers, status labels, sources and "still being documented" lists are styled as features, not hidden as footnotes.
4. **Restraint.** Bronze appears as rules, numerals and focus accents. Forest green chapters are used sparingly. Corners are square, and pill shapes are used only for status dots.
5. **It works with every animation off.** Motion is progressive enhancement.

## Tokens (`app/globals.css`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--canvas` | `#F5F2EB` warm ivory | `#101512` | Page ground |
| `--paper` | `#FAF8F4` editorial paper | `#19211C` | Raised sections and panels |
| `--ink` | `#191C1A` deep charcoal | `#F0EDE5` | Primary text |
| `--ink-soft` | `#545852` (6.9:1) | `#B5B9B1` | Secondary text. The brief's warm grey `#777A74` is only 4.0:1 on ivory, so it is kept as `--muted` for large text and decoration |
| `--forest` / `--accent` | `#203D32` | `#A5B9A4` (accent green) | Primary actions, links, italic emphasis |
| `--bronze` | `#A68B60` | `#BCA275` | Rules, folio dashes, plate numbers. Never small text on ivory (2.9:1) |
| `--bronze-ink` | `#7A6440` (5.3:1) | `#BCA275` | Small bronze labels |
| `--rule` | `#DDDAD2` | `#2B352F` | Hairlines |
| `--inverse` | `#203D32` | `#19211C` | "Chapter" sections and the footer |
| `--inverse-accent` | `#D4BF98` | `#BCA275` | Bronze on forest (6.9:1) |

**Theme:** explicit choice (`data-theme` on `<html>`, stored in `localStorage`) wins over system preference. An inline script applies it before first paint, so the page doesn't flash. Without JavaScript, the site follows `prefers-color-scheme`.

## Type

- **Newsreader** (variable, optical-size axis; SIL Open Font License) for display, headlines, statements and article text. Its optical sizing keeps 88px headlines crisp and 20px reading text sturdy.
- **Inter** (variable; OFL) for navigation, body copy in interface sections, labels and forms.
- Both are self-hosted from `@fontsource-variable`. No third-party font requests are made.

| Class | Size (fluid, `clamp`) | Role |
|---|---|---|
| `--text-hero` | 42px (phone) → 81px (1440) → 88px max | Homepage hero |
| `--text-h1` | 40 → 88px | Page titles |
| `--text-h2` | 32 → 64px | Section headlines |
| `--text-statement` | 28 → 64px | Pull statements and quotes |
| `--text-lead` | 18 → 22px | Standfirsts |
| `.prose-article` | 19 → 21px, line-height 1.68, about 68ch | Long-form reading, with a drop capital |
| `.label` / `.folio` | 12px, 0.14em tracking, uppercase | Section folios ("02 — Selected work"), metadata |

Italics (`<em>`) carry the second half of most headlines ("Ideas into *institutions.*"). It is the site's typographic signature.

## Brand marks

- **Monogram** (`components/brand/Monogram.tsx`): an original drawn PT. The T's stem doubles as the P's upright, a single shared stroke for two letters, finished with a foot and a bronze full stop. It is also used as the favicon and in share images.
- **Wordmark** (`components/brand/Wordmark.tsx`): the monogram, a hairline divider, and PAUL TOJE in widely tracked Newsreader capitals.
- Neither mark borrows from any employer or bank identity.

## Composition

- A 12-column grid inside `.wrap` (max 1536px, with gutters from 16px to 72px).
- **Folio column:** most sections put the folio in columns 1–3 and the content in columns 4–12, like the running margin of a magazine page.
- **Asymmetry:** photos in a sequence are offset vertically (`lg:mt-28`, `lg:mt-56`) rather than aligned in rows. Pages never use three equal cards.
- **Chapters:** `.inverse` sections (forest) mark a change of register: Impact, Topics, Becoming Paul and the footer.
- **Mobile is its own composition.** The hero puts the headline first and the portrait bleeds to the screen edges. Ledgers become two-column rows. The navigation is a full-screen index with numbered serif entries.

## Photography

- Source: `content/photography-manifest.json`, processed by `npm run photos` (see `docs/content-guide.md`).
- Presented as **plates**: an aspect-ratio frame with per-photo focal points (separate desktop and mobile), a plate number in italic bronze, and a caption beneath. Text never overlays a subject.
- No filters, smoothing or colour grading beyond optional per-photo `grade` values (none set). Archival photos keep their original character.
- Preview builds draw a hatched "awaiting original" plate for anything outstanding. Production builds render only cleared photos, and layouts collapse gracefully without them.
- Click to enlarge: an accessible `<dialog>` lightbox (Escape and backdrop click close it, and focus returns to the photo).

## Motion

- Scroll reveals use the CSS `animation-timeline: view()`, with no JavaScript and no scroll hijacking. Content starts at 25% opacity, never hidden, and browsers without support show it static.
- Hero lines rise in sequence once on load (0.9s). Images settle from 104.5% scale.
- The article reading-progress bar is a CSS scroll timeline.
- Everything is disabled under `prefers-reduced-motion`.

## Components

| Component | Purpose |
|---|---|
| `SectionHead` | Folio, headline and standfirst |
| `Masthead` | Inner-page opener |
| `Photo` | Manifest-driven responsive `<picture>` (AVIF and WebP), focal points, plate caption, lightbox, preview placeholder |
| `StatusTag` | Live product · Approved initiative · Prototype · In development · Proposed venture · Past contribution |
| `PendingBadge` | Preview-only "Awaiting confirmation" or "Draft for Paul's approval" marker |
| `ArrowLink`, `Button` | Underlined inline action. Square-cornered primary or ghost button |
| `ProjectCover` | Genuine screenshots, factual map or explanatory art per project. Typographic plate for candidates |
| `PerspectiveExplorer`, `ProjectExplorer` | URL-synced search and filters |
| `ThemeToggle`, `Lightbox`, `CopyButton` | The only interactive islands, besides the header and forms |

## Accessibility commitments

WCAG 2.2 AA contrast in both themes, visible focus, a skip link, 44px touch targets, a focus-trapped mobile drawer that closes on Escape, labelled forms with live-region feedback, alt text written from the actual photographs, and no information conveyed by colour alone (status labels pair a dot with text).
