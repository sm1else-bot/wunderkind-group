# The Wunderkind Group

Static corporate website. No framework or production dependencies. Node 20 or newer.

## Run

```
npm ci
npm run build
npm run dev
```

Open http://127.0.0.1:4173. `dist/` is the complete deployable website.

## Edit

- `data/portfolio.json`: twelve approved portfolio entries in display order. Null URLs intentionally produce no links. PocketPixels intentionally has no description.
- `data/site.json`: editable About text, canonical origin, recruitment URL and contact email.
- `assets/brands/<id>/`: approved brand assets. Set each entry's `logo.src` and optional `logo.colorSrc` paths. `widthPercent`, `heightPercent`, `offsetX` and `offsetY` provide individual optical adjustments. Proportions are preserved.
- `data/lostnfound.json`: the complete record-label catalogue. Release records reference shared track IDs, so Eternal Sunshine is counted once even though it appears on two sleeves. Stream counts are edited in `tracks` independently of presentation.
- `assets/lostnfound/artwork/`: 17 original release covers, stored locally. Each release records its artwork source and verified Apple Music / Spotify URLs.
- `assets/lostnfound/shop.css`, `shop.js`, `texture.svg`, `woodgrain.svg`: the record shop's separate presentation and interaction. The composition is HTML, CSS and SVG, with individual cover images and the existing original lighthouse image. No screenshot is used in the page.
- `scripts/lostnfound.mjs`: static label-page renderer. Corporate styles and scripts are not loaded on this page.

## Verify

```
npx playwright install chromium
npm test
```

Tests cover exact portfolio order and links, keyboard and touch interaction, responsive layouts, routes and discovery files. Screenshots go to ignored `test-results/`. To test a deployment, set `TEST_URL` to its origin before running `npm test`.

## Hosting

Production is hosted on GitHub Pages from the `master` branch of `sm1else-bot/wunderkind-group`. The repository is public temporarily, as explicitly requested, while GitHub Education approval is pending. Once GitHub Pro is active, verify private-repository Pages eligibility before changing visibility back.

`.github/workflows/pages.yml` builds and runs the browser/accessibility tests, then publishes `dist/`. Pushes to `master` publish automatically. Pages' custom domain is `wunderkind.group`, configured through GitHub's repository settings. DNS stays at Porkbun: apex ALIAS and www CNAME point to `sm1else-bot.github.io`.

The site carries its content security and referrer policies in HTML metadata. GitHub Pages does not apply `netlify.toml` response headers. The old Netlify project is retained for rollback; Netlify deployment credits currently block new publishes there. GitHub Pages HTTPS is enabled for the apex and www domains. All 19 browser and accessibility checks passed against https://wunderkind.group after migration, including mouse, keyboard and touch dismissal. Both pending Aether hover clearance and persistent-hover fixes are included.

## Pending content

All twelve portfolio identities are configured, including the approved outlined Chennai.one Marina Sunset composition. Pavilion and Aether use the requested self-hosted typography; the other supplied or repository-sourced brands are installed. The recruitment portal URL and public contact details remain unset. About copy is supplied by the owner. Lostnfound now has its own catalogue page. Its demo submission URL and official social profile URLs remain unset; unverified social links are omitted. Sailor Song remains listed without a Spotify destination because it is unavailable. Its duration and the nine unknown per-track stream counts remain null. No provisional estimates are published.
