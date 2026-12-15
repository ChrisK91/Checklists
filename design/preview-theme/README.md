# Preview theme (temporary)

Minimal Hugo theme used to render the real content in the new design before the migration.
It uses the plain CSS from the mockup; the final theme (`themes/medist/`) will use Tailwind 4.

The built result is in `design/preview/` (open `design/preview/index.html` in a browser).

To rebuild from a scratch copy of the repository:

    cp -r design/preview-theme themes/preview
    cp design/fonts/*.woff2 themes/preview/static/fonts/
    rm -rf layouts   # the old project-level shortcodes would override the theme's
    hugo --config config.toml,themes/preview/preview.toml -d /tmp/preview

Calculator pages only show a placeholder here.
