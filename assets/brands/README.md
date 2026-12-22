# Brand assets

Add approved files in `assets/brands/<portfolio-id>/`. Every entry in `data/portfolio.json` has the same `logo` configuration:

```
"logo": {
  "src": null,
  "colorSrc": null,
  "widthPercent": 80,
  "heightPercent": 55,
  "offsetX": 0,
  "offsetY": 0
}
```

Set `src` to the absolute site path of an approved SVG or raster image. Optionally set `colorSrc` to its colour variant, shown on hover, focus and touch activation. Size values define a containing box within the cell, in percent; offsets are pixels for optical adjustment. Original proportions are preserved with `object-fit: contain`. Keep `src` null to retain the existing wordmark. Lostnfound uses the supplied lighthouse PNG, inverted in CSS for the white homepage. Hyrax.One uses the supplied hyrax PNG with its original proportions. Pavilion uses the requested self-hosted Graduate wordmark. Commonstate uses its original repository SVG. PocketPixels, Additional Work and BIZZI use the supplied PNGs. Volition Labs, VersionCode and Chennai.one use their approved outlined SVG compositions. All twelve entries now have configured identities.

For Lostnfound, set data/site.json lostnfound.logo to the approved lighthouse asset. No replacement lighthouse has been drawn.

Alumn.fyi uses `logo.markup` to reuse its original repository's HTML brand lockup, SVG icon and self-hosted Manrope font. See `alumn/README.md` for source provenance. Use this optional field only for trusted, checked-in brand markup.
