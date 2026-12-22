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

Set `src` to the absolute site path of an approved SVG or raster image. Optionally set `colorSrc` to its colour variant, shown on hover, focus and touch activation. Size values define a containing box within the cell, in percent; offsets are pixels for optical adjustment. Original proportions are preserved with `object-fit: contain`. Keep `src` null to retain the existing temporary wordmark. No approved portfolio logo assets are currently present.

For Lostnfound, set data/site.json lostnfound.logo to the approved lighthouse asset. No replacement lighthouse has been drawn.
