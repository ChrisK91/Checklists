# Content issues

## Open: awaiting your decision

I have **not** changed these.

| # | File | Issue | Suggested fix |
|---|---|---|---|
| N1 | `content/_index.de.md` | "Der Quellcode … ist auf GitHub über den **Button rechts** zu erreichen." The new design has no button on the right. (The English page was fixed as approved.) | "… über den GitHub-Link zu erreichen." |
| N2 | `content/calculators/nutrition.html`, `nutrition.de.html` | Range results lack a space before the unit: "880 to 1120**kcal/d**" (four places per file). | Add the space. |
| N3 | `content/checklists/protective_lung_ventilation/index.md` vs `content/calculators/ventilation.html` | The checklist gives predicted body weight as 50 / 45.5 + **0.91** × (height − 152) (ARDSNet). The ventilation calculator, which the checklist links to, uses the Devine factor **0.9**. The difference is under 0.5 kg in the usual height range. | Use 0.91 in the calculator, or 0.9 in the text. (ARDSNet strictly uses 152.4 cm, too.) |
| N4 | `content/about.md`, `about.de.md` | The Twitter link (`twitter.com/ChrisK91`) is unchanged. | Keep, change to x.com, or remove. |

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
