# medist.org design toolkit

Status: **draft for approval**. Nothing in `layouts/`, `themes/` or `content/` has been changed yet.
The mockup that shows these rules is `design/mockup.html`. Open it directly in a browser; it needs no build step.

## 1. What the current site already does (the starting point)

| Aspect | Current implementation | Keep / change |
|---|---|---|
| Ink colour | Tailwind `gray-900` (#111827) for header, footer, headings | Keep as the base ink and as the dark-mode background |
| Page background | `gray-50` (#f9fafb) | Keep |
| Body text | `gray-700` (#374151) | Darken to `gray-800` for better contrast in long lists |
| Accent | Indigo (`indigo-300/500`) in header subtitle, focus rings and rules | Keep indigo as the only interactive colour (links, focus, selected states) |
| Section colours | Calculators blue-900, checklists green-900, links purple-900, PerfuRate yellow-900 (large filled buttons) | Keep the hues, but only as small text labels; no filled colour blocks |
| Typeface | Tailwind default sans (system UI stack) | Keep, with no web font downloads |
| Content width | Typography plugin `prose` (about 65ch) | Keep the width, but space lists more tightly |
| Navigation | Dark sticky bar, page title repeated in upper case, hamburger on mobile | Lighter bar, no repeated title, no hamburger (three links fit on a phone) |
| TOC | Floating panel on a patterned dark background | Plain sticky column on desktop, collapsible "Contents" on mobile |
| Tags | Dark upper-case pills | Plain small text links |
| Decoration | Wave SVG background pattern, shadows, rounded 3xl card | Remove all of it |
| Calculators | Vue 2, bordered cards with shadow, results shown in disabled indigo inputs | Keep Vue 2 logic unchanged; show results as read-only text with units |

## 2. Principles

1. **Content first.** The page title, a one-line description and the content are the page. The header adds nothing that competes with them.
2. **Hierarchy comes from type, not boxes.** Size, weight and spacing structure the page. Borders are 1 px hairlines. No shadows, gradients or rounded "cards" for text content.
3. **Scannable lists.** Checklists are mostly nested lists. Spacing is tight, nesting is shown with a thin guide line, and bold lead words stand out.
4. **One accent colour.** Indigo means "you can interact with this". The section hues only label what kind of page you are on.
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
| `--c-accent` | `#4338ca` indigo-700 | `#a5b4fc` indigo-300 | Links, focus ring, selected language |
| `--c-accent-soft` | `#eef2ff` indigo-50 | `#1e1b4b` indigo-950 | Selected table row, search highlight |
| `--c-checklist` | `#166534` green-800 | `#86efac` green-300 | "Checklist" label |
| `--c-calculator` | `#1e40af` blue-800 | `#93c5fd` blue-300 | "Calculator" label |
| `--c-warn` | `#92400e` amber-800 on `#fffbeb` | `#fcd34d` amber-300 on `#2a2110` | Notes such as "work in progress" |
| `--c-danger` | `#991b1b` red-800 on `#fef2f2` | `#fca5a5` red-300 on `#2a1414` | Critical warnings (available, not used by current content) |

## 4. Typography

System font stack: `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
Monospace (formulas): `ui-monospace, "SF Mono", Menlo, Consolas, monospace`.
No font files are downloaded, so there are no external requests (relevant for GDPR) and no layout shift.

| Style | Size (mobile → desktop) | Weight | Line height | Use |
|---|---|---|---|---|
| Display / H1 | 1.75rem → 2rem | 650 | 1.2 | Page title |
| Lead | 1.0625rem → 1.125rem | 400, `--c-muted` | 1.5 | Page description under the title |
| H2 | 1.25rem | 650 | 1.3 | Checklist sections; a hairline above, 2.25rem top margin |
| H3 | 1.0625rem | 650 | 1.35 | Sub-sections |
| Body | 1rem → 1.0625rem | 400 | 1.6 (paragraphs), 1.45 (list items) | Text |
| Label / eyebrow | 0.8125rem | 600, letter-spacing .02em | 1.3 | Page type label, form labels, TOC heading |
| Small / meta | 0.875rem | 400, `--c-muted` | 1.4 | Dates, tags, hints, footer |
| Result value | 1.5rem | 600, tabular figures | 1.2 | Calculator results |
| Formula | 0.8125rem mono | 400, `--c-muted` | 1.4 | Formula under each result |

Sentence case everywhere. No upper-case text transforms.

## 5. Spacing and layout

- 4 px base unit. Common steps: 4, 8, 12, 16, 24, 32, 48.
- Content column: max 42rem (about 70 characters).
- Desktop (≥ 1024 px): content column plus a 14rem sticky table of contents on the right.
- Mobile: single column, 16 px side padding, the table of contents collapses into a "Contents" disclosure under the title.
- Header: 56 px, surface colour, 1 px bottom line. Sticky on desktop; on mobile it scrolls away to keep the screen for content.
- Tables scroll horizontally inside their own container on narrow screens and never widen the page.
- Touch targets are at least 40 px high (nav links, inputs, radio rows, checkboxes).

## 6. Components

| Component | Rules |
|---|---|
| Header | Wordmark "medist" (bold "med" + "ist", matching the name origin) on the left. Links: Checklists, Calculators, About. Search field (desktop) or search link (mobile). Language switch as `EN · DE` text; the current language is ink coloured, the other is a link to the translation of the current page. |
| Page head | Eyebrow (section label in section colour plus tags), H1, lead, meta line (`Updated 9 Sep 2021`). |
| Lists | Bullets in `--c-muted`. Nested levels get a 1 px guide line at the left. Item spacing 0.25rem. |
| Links | Accent colour, underline offset 2px; external links get no icon (it would be noise in dense lists). |
| Tables | Full width, header row on surface colour, 1 px row lines, numeric cells right-aligned with tabular figures. Wrapped in a horizontal scroll container. |
| Callout | Left 3 px bar plus tinted background, for `note`, `warning` and `danger`. Plain text, no icons. |
| Calculator panel | Surface background, 1 px border, 8 px radius. Title, one-line description with source link, input grid, then a result block separated by a hairline. |
| Input | Label above, unit shown inside the field at the right, 1 px `--c-line-strong` border, 6 px radius, accent focus ring (2 px). Number inputs use `inputmode="decimal"`. |
| Result | Label, large tabular value, unit, then formula. Results are `<output>` elements, not disabled inputs. |
| Button | Only one style: outline, text in ink colour. Used for "Reset". |
| Download link | Text link with file type and size, for example `Pocket card (PDF, 812 KB)`. |
| Footer | One muted line: author, source on GitHub, last modified date. |

## 7. Content and tone rules for the templates

- Interface text is short and literal: "Contents", "Updated", "Search", "Reset". No taglines, no marketing phrasing, no emoji.
- The template adds no content of its own other than navigation labels and dates. All medical text stays exactly as written in `content/`.

## 8. Technical stack (planned)

- Hugo extended, updated from 0.145 to the current release, using Hugo's built-in `css.TailwindCSS` pipe (Tailwind 4 CLI). PostCSS, autoprefixer, postcss-import and PurgeCSS are removed.
- Tailwind 4 with `@tailwindcss/typography` (customised to the tokens above) and the CSS-first `@theme` configuration. `@tailwindcss/forms` is replaced by the small input styles defined in the theme.
- Theme stays a separate folder (`themes/medist/`), split into `baseof`, partials (`head`, `header`, `footer`, `page-head`, `toc`, `search`, `analytics`) and page layouts.
- Umami analytics stays exactly as it is now (same script URL, website ID, `data-do-not-track`).
- Staticman and the comment partials are removed (`staticman.yml`, `data/comments/`, comment templates, i18n strings).
- Lunr search stays (client-side, offline index).
- All existing URLs are kept. A build check compares the generated file list with the current site's.
