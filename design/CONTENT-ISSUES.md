# Content issues

## Open: awaiting your decision

I have **not** changed these.

| # | File | Issue | Suggested fix |
|---|---|---|---|
| N12 | `content/checklists/hyperkalemia.md` | "The first **cause** of action however, is to shift the potassium into the cells." Probably "course of action". | "The first course of action, however, is to shift potassium into the cells." |
| N13 | `content/checklists/hyperkalemia.md` | Not an error: `postid:` appears twice in the front matter. It was used by the comment system and is dropped with Staticman, so it does no harm. | Remove both lines during the Staticman removal (no visible change). |
| N11 | `content/checklists/inr mechanical valves.en.md`, `.de.md`, `hyperkalemia.md` | Not an error: the raw HTML tables carry layout classes from the old theme (`max-w-[100px]`, `w-1/5`, `text-gray-500`, `hover:bg-gray-200`, …). `max-w-[100px]` is what squeezed the first INR column on phones. The new theme ignores width limits inside tables, so nothing needs to change; the classes could be removed later for tidiness. | No action needed. |

## Done (approved in the fourth review)

| # | File | Change |
|---|---|---|
| N10 | `hyperkalemia.md` | Description shortened to "Assessment and treatment of hyperkalemia." |
| N5 | `nutrition.html`, `nutrition.de.html` | Devine factor 0.9 → 0.91 in the description, comments and calculation. |
| N6 | `perfurate.md`, `perfurate.de.md` | `description` field added (first sentence of the page); full stop added to the German sentence. |
| N7 | `niv.md`, `niv.de.md` | I:E 1:2 to 1:2.5 (DE 1:2 bis 1:2,5). |
| N8 | `niv.md`, `niv.de.md` | fIO → FiO2. |
| N9 | `niv.de.md` | "Einschränkungen". |

## Done (approved in the third review)

- N1 `_index.de.md`: "… über den GitHub-Link zu erreichen."
- N2 `nutrition.html`, `nutrition.de.html`: space before "kcal/d" in range results.
- N3 `ventilation.html`: predicted body weight factor 0.91 (description, comments and code).
- N4 `about.md`, `about.de.md`: Twitter link removed.

## Done (approved in the second review)

Calculation and unit errors:
- `abg.html`, `abg.de.html`: unit of the four expected HCO₃⁻ results changed from mmHg to mmol/l.
- `nutrition.html`, `nutrition.de.html`: BMI 30–50 kcal/d (and 75 % value) now 11–**14** × weight, matching the 11–14 kcal/kg label.
- `nutrition.html`, `nutrition.de.html`: formula text now 48.4 + 77 × (height [m] − 1.50) (DE: 48,4 + 77 × (Größe [m] − 1,50)).
- `pneumonia.html`: PSI criterion label now "Hematocrit < 30 %".

Text errors:
- `hyperkalemia.md`: "K 5.5 – 5.9 mmol/l"; "> 5.5 mmol/l with the following".
- `inr mechanical valves.en.md`: "risk factor" (2×).
- `inr mechanical valves.de.md`: "Risikofaktoren", "Trikuspidalersatz"; description now German ("Übersicht über den Ziel-INR bei mechanischem Klappenersatz").
- `sepsis.md`: "first dose is"; "30 ml/kg"; trailing comma removed.
- `protective_lung_ventilation/index.md`: "Protective Lung Ventilation Pocketcard"; women 45.5 (see N3 for the remaining factor question).
- `nutrition_hepatic.html`: "without malnutrition to … in malnutrition".
- `nutrition.html`: "actual weight", "75% of kcal/d". `nutrition.de.html`: result strings in German ("basierend auf dem aktuellen Gewicht / dem Idealgewicht", "bis").
- `pneumonia.html`: description "pneumonia".
- `calculators/_index.md`, `_index.de.md`: "calculators" / "Rechner".
- `links.de.md`: headings "Bücher" and "Webseiten, Apps und Tools", typos "ausführliche", "Kapitel". The old anchors `#books` and `#websites-apps-and-tools` are kept with explicit heading IDs, so existing links to them still work.
- `about.de.md`: "Eine kurze Beschreibung über mich."; "entstand diese Seite".
- `_index.md`: "The name of the site …"; "via the GitHub link".

Technical:
- Google Analytics removed from `config.toml`.
- Broken `ga('send', …)` click handlers removed from the `downloadcard` and `downloadmedication` shortcodes.
- To do during the migration (the old layout files are replaced anyway): Google custom search embed, the `//vue.min.js` path.

Check: every heading anchor on every page was compared before and after these edits; none changed.
