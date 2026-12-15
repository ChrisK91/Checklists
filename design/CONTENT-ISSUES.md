# Content issues found during the design review

I have not changed any of these. They are listed for you to decide on.
I'll add to this list during the migration, when every page gets read in full.

## Calculation or unit errors (affect results)

| File | Issue |
|---|---|
| `content/calculators/nutrition.html`, `nutrition.de.html` | For BMI 30–50 the label says **11–14 kcal/kg/d**, but the kcal/d result (and its 75 % value) is computed as **11 × weight to 24 × weight**. The upper factor should probably be 14. |
| `content/calculators/pneumonia.html` | PSI criterion is shown and scored as **"Hematocrit < 20 %"**. Fine et al. 1997 uses **hematocrit < 30 %**. |
| `content/calculators/abg.html`, `abg.de.html` | All four "Expected HCO₃⁻ of … **mmHg**" results have the wrong unit; it should be **mmol/l** (mEq/l). The mockup already shows mmol/l for illustration. |
| `content/calculators/nutrition.html`, `nutrition.de.html` | The formula in the description reads *48,4 + 77 \* (height − 150 cm)*, but the code (correctly) uses height in metres: 48.4 + 77 × (height [m] − 1.50). As written, the text implies 77 kg per cm. |

## Text errors

| File | Issue |
|---|---|
| `content/checklists/hyperkalemia.md` | Mild: "K **<** 5.5 – 5.9 mmol/l" (the "<" should go). Severe: "> 5.5**.** mmol/" (stray dot, missing "l"). |
| `content/checklists/inr mechanical valves.en.md` | "risk **faktor**" (2×) → "risk factor". |
| `content/checklists/inr mechanical valves.de.md` | "**Riskofaktoren**" → "Risikofaktoren"; "**Trikuspdialersatz**" → "Trikuspidalersatz"; the front-matter description is in English. |
| `content/checklists/sepsis.md` | "first doses **is** a normal dose"; "30 ml/kg **KG**" (kg written twice); the list item about blood glucose ends with a comma. |
| `content/checklists/protective_lung_ventilation/index.md` | Pocket card resource title "**Protectiv** Lung Ventilation Pocketcard". The formula in the text uses 0.91 and women 45, the calculator uses 0.9 and 45.5 (minor inconsistency). |
| `content/calculators/nutrition_hepatic.html` | "… g/d **with** malnutrition to … g/d **in** malnutrition": the first should probably read "without malnutrition". |
| `content/calculators/nutrition.html` | "acutal weight" (DE file); the DE calculator shows its result strings in English ("based on actual weight"). Placeholder "75% og kcal/d". |
| `content/calculators/pneumonia.html` | Description: "related to **pneumonie**". |
| `content/calculators/_index.de.md`, `_index.md` | Both say "different **checklists** available" on the calculators page. |
| `content/links.de.md` | Headings "Books" and "Websites, Apps and Tools" are in English; "ausfürhliche", "Kaptiel". |
| `content/about.de.md` | "Eine **Kurze beschreibung**" → "Eine kurze Beschreibung"; "erstand diese Seite" → "entstand". |
| `content/_index.md` | "The name of the **sites** comes from …"; "via the GitHub-Button" (the new design has no button, only a "Source on GitHub" link; the sentence may need adjusting). |

## Technical (not text)

- Google Analytics (`googleAnalytics = 'G-R39L27N49K'` in `config.toml`) runs alongside Umami.
- `downloadcard` and `downloadmedication` call `ga('send', …)` on click. That function no longer exists with gtag.js, so every click throws a JavaScript error (the download itself still works).
- Vue is loaded as `{{ .Site.BaseURL }}/vue.min.js`, which produces `https://medist.org//vue.min.js` (double slash).
- The Twitter link on the About page points to `twitter.com`.
