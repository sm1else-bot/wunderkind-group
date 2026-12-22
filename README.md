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
- `data/site.json`: editable About text, canonical origin, recruitment URL, contact email, and empty Lostnfound catalogue.
- `assets/brands/<id>/`: approved brand assets. Set each entry's `logo.src` and optional `logo.colorSrc` paths. `widthPercent`, `heightPercent`, `offsetX` and `offsetY` provide individual optical adjustments. Proportions are preserved. Current text treatments are placeholders.
- Lostnfound lighthouse: set `lostnfound.logo` to the approved asset path. No replacement lighthouse has been invented.
- Lostnfound releases: `{"title":"...","artist":"...","artwork":"/assets/brands/lostnfound/...","links":[{"label":"...","url":"https://..."}]}`. No releases supplied or invented.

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

All twelve portfolio identities are configured, including the approved outlined Chennai.one Marina Sunset composition. Pavilion and Aether use the requested self-hosted typography; the other supplied or repository-sourced brands are installed. The recruitment portal URL and public contact details remain unset. About copy is supplied by the owner. The minimal Lostnfound page remains unchanged; its separate lighthouse setting and catalogue can be configured later.
