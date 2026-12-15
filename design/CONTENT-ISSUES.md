# Content issues

## Open: awaiting your decision

I have **not** changed these.

| # | File | Issue | Suggested fix |
|---|---|---|---|
| N5 | `content/calculators/nutrition.html`, `nutrition.de.html` | After N3, the ventilation calculator uses 0.91 kg/cm, while the Devine ideal-weight calculator on the nutrition page still uses **0.9**. Both are labelled "Devine formula". | Use 0.91 there too, or leave as is (the nutrition page is not about ventilation). |
| N6 | `content/perfurate.md`, `perfurate.de.md` | Not an error: the home page PerfuRate section needs a short text. I would add a `description` front-matter field with the first sentence the page already has (EN: "I have created a small application to aid with dose-calculation for infusion pumps. It is available in the Google Play Store."; DE: "Ich habe eine kleine Android-App entwickelt, die bei der Berechnung von Perfusor-Laufraten hilft."). The DE page's sentence also lacks a final full stop ("…über den Play-Store verfügbar"). | Add the field; add the full stop. |
| N7 | `content/checklists/niv.md`, `niv.de.md` | "I:E 1:2 to **1:25**" (DE "bis 1:25"); presumably 1:2.5 (DE 1:2,5). | Change to 1:2.5 / 1:2,5. |
| N8 | `content/checklists/niv.md`, `niv.de.md` | "**fIO**" (2× per file); the usual notation is FiO₂. | Write FiO2 (or FiO<sub>2</sub>). |
| N9 | `content/checklists/niv.de.md` | "anatomische **EIn**schränkungen". | "Einschränkungen". |
| N10 | `content/checklists/hyperkalemia.md` | Not an error: the front-matter description is identical to the first paragraph, so the page shows the same text twice (as the lead under the title and as the first paragraph). Other pages have a short description. | Shorten the description, e.g. "Assessment and treatment of hyperkalemia." |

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
