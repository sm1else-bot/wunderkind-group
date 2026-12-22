# Alumn.fyi original brand

Reused from `sm1else-bot/alumn-fyi` at commit `bb244511db2c4f582e5c353858bbd883370c11e4`.

- `icon.svg` is an unchanged copy of `public/favicon.svg`, including the outlined white serif a and period on the original blue background.
- `wordmark.html` retains the original brand's inner markup from `views.js`. Its icon URL points to the local copy; a non-link wrapper allows the portfolio cell to remain the only link.
- Brand rules in `assets/home.css` are scoped copies of `.brand`, `.brand-mark` and `.brand-dot` from `public/styles.css`. Original font size, weight, tracking, icon dimensions, spacing, ink and blue are retained.
- `manrope-latin-wght-normal.woff2` is the exact font served by alumn.fyi, verified byte-for-byte against the repository's locked `@fontsource-variable/manrope@5.3.2` dependency. Its license is included in `OFL.txt`.

No artwork was redrawn. The portfolio renderer loads this trusted local markup using the entry's `logo.markup` field.
