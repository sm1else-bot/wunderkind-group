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

The intended canonical domain is `wunderkind.group`. Its DNS is currently hosted at Porkbun and must point to this Netlify site before that domain can serve it with a valid certificate. Do not assume the Netlify hostname proves custom-domain activation.

Deployed and browser-tested at https://wunderkind-group.netlify.app. The domain is attached in Netlify. At Porkbun, replace the apex parking records with an ALIAS for `@` pointing to `apex-loadbalancer.netlify.com`, and set `www` to a CNAME pointing to `wunderkind-group.netlify.app`. Preserve unrelated mail and verification records. See [Netlify's external DNS instructions](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/). Porkbun access is not connected to this workspace, so these records have not been changed.

## Pending content

Approved logos (including the original Lostnfound lighthouse), recruitment portal URL and public contact details. About copy is limited to the supplied company positioning and portfolio categories. All current brand treatments are temporary typography.
