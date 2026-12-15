# medist theme

Hugo theme for medist.org. Design rules, colours and type: `design/DESIGN.md`.

Requires Hugo ≥ 0.160 (extended not needed) and Node.js (Tailwind CSS 4 runs through Hugo's `css.TailwindCSS`).

```
npm ci
hugo server        # development
hugo --minify      # production build into public/
```

## Files

| File | What it renders |
|---|---|
| `layouts/baseof.html` | Page frame: head, header, main, search results, footer, scripts |
| `layouts/home.html` | Start page: intro, checklists, calculators, recently updated, PerfuRate app |
| `layouts/single.html` | Checklists and text pages: page head, contents (sidebar on desktop, bar on phones), related pages |
| `layouts/noprose.html` | Calculator pages (`layout: noprose` in the front matter); loads Alpine.js |
| `layouts/list.html` | Section lists, the tag overview and tag pages |
| `layouts/404.html` | Not-found page with search and page lists |
| `layouts/home.searchindex.json` | Search index (`search.json`, `de/search.json`) for lunr |
| `layouts/_partials/head.html` | Meta tags, fonts, stylesheet, Umami analytics, calculator helpers |
| `layouts/_partials/header.html` | Wordmark, navigation, search field, language switch |
| `layouts/_partials/footer.html` | Footer band with the wave pattern and secondary links |
| `layouts/_partials/page-head.html` | Type label and tags, title, description, "Updated" date |
| `layouts/_partials/related.html` | "Related" list (rules in the file) |
| `layouts/_partials/item.html` | One entry in a page list |
| `layouts/_partials/search-results.html` | Container that search results replace the page with |
| `layouts/_partials/css.html`, `scripts.html` | Stylesheet and script pipeline |
| `layouts/_markup/render-table.html` | Wraps Markdown tables for the phone layout |
| `layouts/_shortcodes/` | `html`, `checkbox`, `downloadcard`, `downloadmedication` (used in the content) |
| `assets/css/main.css` | All styles: Tailwind 4 import, fonts, colour tokens (light and dark), components, print |
| `assets/js/site.js` | Search (loads lunr on first use), table switch on phones, contents highlighting |
| `static/fonts/` | Inter and Space Grotesk (SIL Open Font License), served from the site |

Alpine.js comes from npm (`node_modules/alpinejs`) through a module mount in `config.toml`.

## Calculators

Each calculator is an HTML content file in `content/calculators/` with an Alpine component:

```html
<div x-data="myCalc()"> … <input x-model.number="weight"> … <output x-text="medist.show(valid, result)"></output> … </div>
<script>
function myCalc() {
  return {
    weight: 80,
    get valid() { return medist.ok(this.weight); },
    get result() { return (this.weight * 2).toFixed(2); }
  };
}
</script>
```

`medist.ok(…)` is true when every value is a number; `medist.show(ok, value)` shows a dash until then.
Markup classes: `calc`, `fields`, `field`, `input` + `unit`, `radios`, `results`, `result` (`name`, `value`, `formula`).
