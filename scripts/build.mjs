import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
const portfolio = JSON.parse(await readFile("data/portfolio.json", "utf8"));
const site = JSON.parse(await readFile("data/site.json", "utf8"));
const brandMarkup = new Map(
  await Promise.all(
    portfolio
      .filter((p) => p.logo.markup)
      .map(async (p) => [p.id, await readFile(p.logo.markup, "utf8")]),
  ),
);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const destination = (url) =>
  url.startsWith("/") ? "View label" : new URL(url).hostname;
const mark = (p) =>
  brandMarkup.has(p.id)
    ? `<div class="brand-artwork brand-lockup">${brandMarkup.get(p.id)}</div>`
    : p.logo.src
      ? `<div class="brand-artwork"><img class="brand-image${p.logo.colorSrc ? " mono" : ""}" src="${esc(p.logo.src)}" alt="" width="260" height="100">${p.logo.colorSrc ? `<img class="brand-image color" src="${esc(p.logo.colorSrc)}" alt="" width="260" height="100">` : ""}</div>`
      : p.mark.map((t) => `<span>${esc(t)}</span>`).join("");
const cards = portfolio
  .map(
    (p) =>
      `<article class="cell ${p.id}${p.logo.src || p.logo.markup ? " has-asset" : ""}"><div class="identity" aria-hidden="true">${mark(p)}</div><div class="details"><div><h2>${esc(p.name)}</h2>${p.description ? `<p>${esc(p.description)}</p>` : ""}</div>${p.url ? `<span class="destination">${esc(destination(p.url))}<span aria-hidden="true">↗</span></span>` : ""}</div>${p.url ? `<a class="cell-link" href="${esc(p.url)}" aria-label="${esc(p.name)}${p.description ? ", " + esc(p.description) : ""}, ${esc(destination(p.url))}"></a>` : `<button class="cell-focus" aria-label="About ${esc(p.name)}" aria-expanded="false"></button>`}</article>`,
  )
  .join("");
function page(title, description, content, path = "/", label = "") {
  const home = path === "/";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="strict-origin-when-cross-origin"><meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'self'"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${site.origin}${path}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:url" content="${site.origin}${path}"><meta name="theme-color" content="#ffffff"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css">${home ? '<link rel="stylesheet" href="/assets/home.css"><link rel="stylesheet" href="/assets/brand-layout.css">' : ""}${home && site.portfolioColorPreview ? '<link rel="stylesheet" href="/assets/color-preview.css">' : ""}<script src="/assets/site.js" defer></script></head><body><a class="skip" href="#main">Skip to content</a><div class="shell"><header><a class="wordmark" href="/">wunderkind</a><nav aria-label="Main navigation">${["About", "Careers", "Contact"].map((n) => `<a href="/${n.toLowerCase()}"${label === n ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav></header>${content}<footer>© 2026 The Wunderkind Group</footer></div></body></html>`;
}
const info = (label, body) =>
  `<main id="main" class="info${label === "About" ? " about" : ""}">${label === "About" ? "" : `<div class="page-label">The Wunderkind Group / ${label}</div>`}<div class="info-body"><h1>${label}</h1>${body}</div></main>`;
const pages = {
  "/": page(
    "The Wunderkind Group",
    "A venture studio evolving into a diversified holding company.",
    `<main id="main"><section class="portfolio" aria-label="Portfolio directory">${cards}</section></main>`,
  ),
  "/about": page(
    "About | The Wunderkind Group",
    "About The Wunderkind Group.",
    info("About", site.about.map((p) => `<p>${esc(p)}</p>`).join("")),
    "/about",
    "About",
  ),
  "/careers": page(
    "Careers | The Wunderkind Group",
    "Careers at The Wunderkind Group.",
    info(
      "Careers",
      `<p>Work with Wunderkind.</p>${site.careersUrl ? `<p><a class="text-link" href="${esc(site.careersUrl)}">Visit our recruitment portal ↗</a></p>` : '<p class="muted">Our recruitment portal will be linked here when available.</p>'}`,
    ),
    "/careers",
    "Careers",
  ),
  "/contact": page(
    "Contact | The Wunderkind Group",
    "Contact The Wunderkind Group.",
    info(
      "Contact",
      site.contactEmail
        ? `<p><a class="text-link" href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a></p>`
        : "<p>Contact details will be available here.</p>",
    ),
    "/contact",
    "Contact",
  ),
  "/lostnfound": page(
    "Lostnfound | Independent record label",
    "Lostnfound. An independent record label.",
    `<main id="main" class="label-page"><div class="label-masthead">${site.lostnfound.logo ? `<img src="${esc(site.lostnfound.logo)}" alt="Lostnfound lighthouse" width="100" height="120">` : ""}<h1>lostnfound</h1><p>Independent record label.</p></div><div class="label-catalogue"><h2>Catalogue</h2>${site.lostnfound.releases.length ? site.lostnfound.releases.map((r) => `<article>${r.artwork ? `<img src="${esc(r.artwork)}" alt="${esc(r.title)} artwork" width="160" height="160">` : ""}<h3>${esc(r.title)}</h3><p>${esc(r.artist)}</p>${(r.links || []).map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join(" ")}</article>`).join("") : "<p>No releases listed.</p>"}</div></main>`,
    "/lostnfound",
  ),
  "/404": page(
    "Page not found | The Wunderkind Group",
    "Page not found.",
    info(
      "Page not found",
      '<p><a class="text-link" href="/">Return to the portfolio ↗</a></p>',
    ),
    "/404",
  ),
};
await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("assets", "dist/assets", { recursive: true });
await writeFile(
  "dist/assets/brand-layout.css",
  portfolio
    .map(
      (p) =>
        `.cell.${p.id} .brand-artwork { --logo-width: ${Number(p.logo.widthPercent)}%; --logo-height: ${Number(p.logo.heightPercent)}%; --logo-x: ${Number(p.logo.offsetX)}px; --logo-y: ${Number(p.logo.offsetY)}px; }`,
    )
    .join("\n"),
);
for (const [path, html] of Object.entries(pages)) {
  const file =
    path === "/"
      ? "dist/index.html"
      : path === "/404"
        ? "dist/404.html"
        : `dist${path}/index.html`;
  await mkdir(file.slice(0, file.lastIndexOf("/")), { recursive: true });
  await writeFile(file, html);
}
await writeFile(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`,
);
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(
    pages,
  )
    .filter((p) => p !== "/404")
    .map((p) => `<url><loc>${site.origin}${p}</loc></url>`)
    .join("")}</urlset>`,
);
await writeFile("dist/.nojekyll", "");
console.log("Built six static pages.");
