# medist.org design toolkit

Status: **revision 3, for approval.** Revision 3: lighter "med" in dark mode (own `--c-brand` token), dividers between the home page sections, PerfuRate section with Google Play badge on the home page. Revision 2, after the first review: Space Grotesk + Inter (self-hosted), extra-bold "med" in the wordmark, a bolder accent, the wave pattern back in the footer, secondary links moved to the footer, and calculators moving to Alpine.js.
The mockup that shows these rules is `design/mockup.html`. Open it directly in a browser; it needs no build step.

## 1. What the current site already does (the starting point)

| Aspect | Current implementation | Keep / change |
|---|---|---|
| Ink colour | Tailwind `gray-900` (#111827) for header, footer, headings | Keep as the base ink and as the dark-mode background |
| Page background | `gray-50` (#f9fafb) | Keep |
| Body text | `gray-700` (#374151) | Darken to `gray-800` for better contrast in long lists |
| Accent | Indigo (`indigo-300/500`) in header subtitle, focus rings and rules | Keep indigo, one step brighter (`indigo-600`), as the only interactive colour and as the colour of "med" in the wordmark |
| Section colours | Calculators blue-900, checklists green-900, links purple-900, PerfuRate yellow-900 (large filled buttons) | Keep the hues, but only as small text labels; no filled colour blocks |
| Typeface | Tailwind default sans (system UI stack) | Space Grotesk for headings and the wordmark, Inter for text, both self-hosted |
| Content width | Typography plugin `prose` (about 65ch) | Keep the width, but space lists more tightly |
| Navigation | Dark sticky bar, page title repeated in upper case, hamburger on mobile | Lighter bar, no repeated title, no hamburger (three links fit on a phone) |
| TOC | Floating panel on a patterned dark background | Plain sticky column on desktop, collapsible "Contents" on mobile |
| Tags | Dark upper-case pills | Plain small text links |
| Decoration | Wave SVG background pattern, shadows, rounded 3xl card | Keep the wave pattern in the dark footer, fading in from the right; remove shadows and the card |
| Calculators | Vue 2 (plus Alpine.js on every page for the menu), bordered cards with shadow, results in disabled indigo inputs | Port to Alpine.js 3, loaded only on calculator pages; formulas unchanged; results as read-only text with units |

## 2. Principles

1. **Content first.** The page title, a one-line description and the content are the page. The header adds nothing that competes with them.
2. **Hierarchy comes from type, not boxes.** Size, weight and spacing structure the page. Borders are 1 px hairlines. No shadows, gradients or rounded "cards" for text content. The only decoration is the wave pattern in the footer, away from the content.
3. **Scannable lists.** Checklists are mostly nested lists. Spacing is tight, nesting is shown with a thin guide line, and bold lead words stand out.
4. **One accent colour.** Indigo means "you can interact with this" (and marks the brand). The section hues only label what kind of page you are on.
5. **Numbers are read precisely.** Calculator values use tabular figures, show their unit, and show their formula in muted monospace.
6. **No motion.** No transitions, animations, spinners or hover lift effects. Hover changes colour or underline only.
7. **Light and dark follow the system** (`prefers-color-scheme`). Both modes meet WCAG AA contrast for body text.
8. **Works without JavaScript** for everything except search and calculators.

## 3. Colour tokens

All colours are CSS custom properties, which Tailwind 4 reads through `@theme`. Names are by role, not by hue.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--c-bg` | `#f9fafb` gray-50 | `#111827` gray-900 | Page background |
| `--c-surface` | `#ffffff` | `#1a2230` | Header, calculator panels, table headers |
| `--c-ink` | `#111827` gray-900 | `#f3f4f6` gray-100 | Headings, values, strong text |
| `--c-text` | `#1f2937` gray-800 | `#d1d5db` gray-300 | Body text |
| `--c-muted` | `#4b5563` gray-600 | `#9ca3af` gray-400 | Descriptions, metadata, formulas, hints |
| `--c-line` | `#e5e7eb` gray-200 | `#2d3748` | Hairlines, input borders (inputs use `--c-line-strong`) |
| `--c-line-strong` | `#9ca3af` gray-400 | `#4b5563` gray-600 | Input borders, list guide lines |
| `--c-accent` | `#4f46e5` indigo-600 | `#818cf8` indigo-400 | Links, focus ring, active nav/TOC item, "med" in the wordmark. Contrast 6.0:1 on `--c-bg` in both modes |
| `--c-brand` | `#4f46e5` indigo-600 | `#a5b4fc` indigo-300 | "med" in the wordmark only. Dark value is lighter than the accent: 8.9:1 on the page, 8.0:1 on the header |
| `--c-accent-soft` | `#eef2ff` indigo-50 | `#1e1b4b` indigo-950 | Selected table row, search highlight |
| `--c-checklist` | `#166534` green-800 | `#86efac` green-300 | "Checklist" label |
| `--c-calculator` | `#1e40af` blue-800 | `#93c5fd` blue-300 | "Calculator" label |
| `--c-warn` | `#92400e` amber-800 on `#fffbeb` | `#fcd34d` amber-300 on `#2a2110` | Notes such as "work in progress" |
| `--c-danger` | `#991b1b` red-800 on `#fef2f2` | `#fca5a5` red-300 on `#2a1414` | Critical warnings (available, not used by current content) |
| Footer | `#111827` with waves in `#f9fafb` at 22 % | `#0b101b`, same waves, 1 px top line | Footer band (always dark, like the old header and footer) |

## 4. Typography

| Role | Family | Source |
|---|---|---|
| Headings, wordmark | **Space Grotesk** (variable, weight 300–700) | `fonts/space-grotesk-var.woff2`, 35 KB |
| Text, labels, numbers | **Inter** (variable, weight 100–900, optical size fixed at 14) | `fonts/inter-var.woff2`, 89 KB; italic `fonts/inter-italic-var.woff2`, 96 KB, only downloaded on pages that use italics |
| Formulas | System monospace: `ui-monospace, "SF Mono", Menlo, Consolas, monospace` | no download |

The fonts are served from medist.org itself, so the browser sends no request to Google (no GDPR issue). They were taken from the official variable fonts (Google Fonts distribution) and subset to Latin, Latin Extended-A, punctuation, super- and subscripts (CO₂, HCO₃⁻), arrows and math operators (≥ ≤ − × ±). Google's own web subsets leave out these symbols, which the content uses. `font-display: swap` shows text immediately in the fallback font. Licence: SIL Open Font License, copies in `fonts/OFL-*.txt`.

**Wordmark:** `med` in Space Grotesk 700 with an additional 0.035em outline in the same colour (700 is the font's maximum weight; the outline makes it heavier without changing the letter shapes), with 0.04em letter-spacing so the heavier letters do not touch, in `--c-brand`. `ist` in Space Grotesk 300, ink colour. `.org` in 300, muted.

| Style | Size (mobile → desktop) | Weight | Line height | Use |
|---|---|---|---|---|
| H1 | 1.875rem → 2.25rem, Space Grotesk | 700, letter-spacing −0.02em | 1.15 | Page title |
| Lead | 1.0625rem → 1.125rem, Inter | 400, `--c-muted` | 1.5 | Page description under the title |
| H2 | 1.375rem, Space Grotesk | 600 | 1.25 | Checklist sections; a hairline above, 2.25rem top margin |
| H3 | 1.125rem, Space Grotesk | 600 | 1.3 | Sub-sections |
| Body | 1rem → 1.0625rem, Inter | 400 | 1.6 (paragraphs), 1.45 (list items) | Text |
| Label / eyebrow | 0.8125rem, Inter | 600, letter-spacing .02em | 1.3 | Page type label, form labels, TOC heading |
| Small / meta | 0.875rem, Inter | 400, `--c-muted` | 1.4 | Dates, tags, hints, footer |
| Result value | 1.375rem, Inter | 600, tabular figures | 1.2 | Calculator results (Inter, not Space Grotesk, for unambiguous digits) |
| Formula | 0.8125rem, monospace | 400, `--c-muted` | 1.4 | Formula under each result |

Sentence case everywhere. No upper-case text transforms.

## 5. Spacing and layout

- 4 px base unit. Common steps: 4, 8, 12, 16, 24, 32, 48.
- Content column: max 42rem (about 70 characters).
- Desktop (≥ 1024 px): content column plus a 14rem sticky table of contents on the right.
- Mobile: single column, 16 px side padding, the table of contents collapses into a "Contents" disclosure under the title.
- Header: 56 px, surface colour, 1 px bottom line. Sticky on desktop; on mobile it scrolls away to keep the screen for content.
- Tables never widen the page. On phones they fit the screen; wide tables offer a switch to a sideways-scrolling layout (see Components).
- Touch targets are at least 40 px high (nav links, inputs, radio rows, checkboxes).

## 6. Components

| Component | Rules |
|---|---|
| Header | Wordmark (see Typography) on the left. Links: Checklists, Calculators, About. Search field (desktop) or search link (mobile). Language switch as `EN · DE` text; the current language is ink coloured, the other is a link to the translation of the current page. |
| Page head | Eyebrow (section label in section colour plus tags), H1, lead, meta line (`Updated 9 Sep 2021`). |
| Lists | Bullets in `--c-muted`. Nested levels get a 1 px guide line at the left. Item spacing 0.25rem. |
| Links | Accent colour, underline offset 2px; external links get no icon (it would be noise in dense lists). |
| Tables | Full width, header row on the page background colour, 1 px row lines, numeric cells centred with tabular figures (only there: Inter's tabular figures also widen hyphens). Every table, Markdown or raw HTML, is wrapped in `.table-wrap`. **Phones:** the table fits the screen and text wraps (default, 14 px text, tighter padding). For tables with three or more columns that would need more room, a small outline button above the table switches to *Scroll sideways*: cells get room (5.5–16rem), the table scrolls inside its frame and the first column stays fixed at the left, with a hairline. The button then reads *Fit to screen*. The choice is remembered for all tables (localStorage). Without JavaScript the fitted table still scrolls if it overflows. Desktop: no button. |
| Callout | Left 3 px bar plus tinted background, for `note`, `warning` and `danger`. Plain text, no icons. |
| Calculator panel | Surface background, 1 px border, 8 px radius. Title, one-line description with source link, input grid, then a result block separated by a hairline. |
| Input | Label above, unit shown inside the field at the right, 1 px `--c-line-strong` border, 6 px radius, accent focus ring (2 px). Number inputs use `inputmode="decimal"`. |
| Result | Label, large tabular value, unit, then formula. Results are `<output>` elements, not disabled inputs. |
| Button | Only one style: outline, text in ink colour. Used for "Reset". |
| Home page | Intro text, then a full-width hairline. Below, two columns on desktop (≥ 900 px) separated by a vertical hairline: left "Checklists"; right "Calculators", "Recently updated" and "PerfuRate App", separated by horizontal hairlines. On phones the same sections stack, separated by horizontal hairlines. Lists inside a section have no row lines, so the dividers mark only the sections. |
| PerfuRate section | Heading, the first sentence of `content/perfurate.md` (taken from a new `description` front-matter field, so the text is maintained in the content file), the official Google Play badge (`static/playbutton_english.png` / `playbutton_german.png`, shown at 135 × 40 px), and a link to the medication data page. The footer link stays as well. |
| Navigation states | Active nav item: ink text with a 3 px accent underline. Active TOC item: accent text and accent left bar. |
| Download link | Text link with file type and size, for example `Pocket card (PDF, 812 KB)`. |
| Footer | Dark band with the wave pattern from the old site, fading in from the right edge (fainter on phones). Left: wordmark, "made by me", last modified date. Right: secondary links (About, Links and literature, PerfuRate App, Tags, Source on GitHub). These links were at the bottom of the home page in revision 1. |

## 7. Content and tone rules for the templates

- Interface text is short and literal: "Contents", "Updated", "Search", "Reset". No taglines, no marketing phrasing, no emoji.
- The template adds no content of its own other than navigation labels and dates. All medical text stays exactly as written in `content/`.

## 8. Technical stack

- Hugo 0.172.3 (CI and local), Node.js 22 in CI. Tailwind CSS 4.3 runs through Hugo's `css.TailwindCSS` (needs the `tailwindcss` and `@tailwindcss/cli` npm packages). PostCSS, autoprefixer, postcss-import, PurgeCSS, `@tailwindcss/forms` and `@tailwindcss/typography` are removed; the article styles are written against the tokens in `themes/medist/assets/css/main.css`.
- Tailwind scans only the theme's templates and scripts (`@import "tailwindcss" source(none)` plus `@source`), so old utility classes left in content files are not generated and cannot interfere.
- Theme: `themes/medist/`, using Hugo's current template layout (`layouts/*.html`, `_partials/`, `_shortcodes/`, `_markup/`). The file list is in `themes/medist/README.md`.
- Umami analytics unchanged (same script URL, website ID, `data-do-not-track`). Google Analytics and the Google custom search embed are removed.
- Calculators: Alpine.js 3.17 from npm, fingerprinted, loaded only on calculator pages (`layout: noprose`). Formulas and default values are unchanged; an automated comparison of the old Vue and new Alpine versions over 14,100 random inputs gave identical results.
- One small script (`site.js`) on every page: search, table switch, contents highlighting. lunr is loaded only when someone searches. The search index now includes the page text.
- Fonts: `themes/medist/static/fonts/`, preloaded.
- Staticman removed (`staticman.yml`, `data/comments/`, comment templates and strings).
- Hugo now refuses HTML content files unless allowed; `config.toml` allows them (`[security] allowContent`) because the calculators are HTML.
- All existing page URLs are kept (checked against the old build's file list). Removed: the old theme's own script files (`/vue.min.js`, `/alpine.min.js`, `/lunr.js`) and the old stylesheet. Heading anchors are kept; only the `#comments` anchor of the removed comment sections is gone.

## Print

Checklists are printed and carried, so every page has a print layout:

- Only the page content: header, footer, table of contents and the table switch are hidden.
- Black on white in any colour mode, 10 pt body text, A4 margins of 14 mm.
- A small source line at the top: `medist.org · <page address>`, plus the "Updated" date from the page head.
- External links are followed by their address in small grey type.
- Headings never end a page; tables, callouts and calculator results are not split across pages.
- Wide tables print fitted to the page width.

## Hyphenation

- German pages: body text, list items and the lead are hyphenated (`hyphens: auto`, words of 8+ letters only), because long compounds leave ragged lines on phones.
- Phones, both languages: table cells are hyphenated.
- Headings are never hyphenated.

## "Updated" date

The date comes from the page's `lastmod` front-matter field if there is one, otherwise from the last git commit that touched the file (`config.toml`: `lastmod = ['lastmod', ':git', 'date', 'publishDate']`). Setting `lastmod` lets the author decide when a page counts as revised; typo fixes then do not change the date.
