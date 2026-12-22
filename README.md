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

Netlify site: `wunderkind-group`. Private source repository: `sm1else-bot/wunderkind-group`. `netlify.toml` defines the build, publish directory and security headers. Publishing is manual: build and test, then use `netlify deploy --prod --dir dist` when authorized. Git pushes alone do not publish.

Production: https://wunderkind.group. DNS remains hosted at Porkbun, with its original nameservers unchanged. The apex ALIAS points to `apex-loadbalancer.netlify.com`; `www` is a CNAME to `wunderkind-group.netlify.app`. The parking records were replaced in Porkbun. Netlify issued a valid certificate for both hostnames. HTTP and HTTPS www redirect to https://wunderkind.group.

Verified on 2026-12-22: HTTPS homepage returns 200, redirects return 301, and all 13 browser and accessibility tests pass against the custom domain. The Netlify fallback remains https://wunderkind-group.netlify.app.

## Pending content

Portfolio assets are still pending for Volition Labs, VersionCode and Chennai.one. Pavilion and Aether use the requested self-hosted typography; the other supplied or repository-sourced brands are installed. The recruitment portal URL and public contact details remain unset. About copy is limited to the supplied company positioning and portfolio categories. The minimal Lostnfound page remains unchanged; its separate lighthouse setting and catalogue can be configured later.
