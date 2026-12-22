import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
const entries = JSON.parse(readFileSync("data/portfolio.json", "utf8"));
const colorPreview =
  JSON.parse(readFileSync("data/site.json", "utf8")).portfolioColorPreview ===
  true;
test("touch screens keep brand colours visible and hide destination labels", async ({
  browser,
}) => {
  const context = await browser.newContext({
    hasTouch: true,
    baseURL: process.env.TEST_URL || "http://127.0.0.1:4173",
  });
  const page = await context.newPage();
  for (const width of [390, 844]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (const id of [
      "alumn",
      "commonstate",
      "pocketpixels",
      "additionalwork",
      "bizzi",
    ])
      await expect(page.locator(`.${id} .brand-artwork`)).toHaveCSS(
        "filter",
        "grayscale(0)",
      );
    await expect(page.locator(".chennai .color")).toHaveCSS("opacity", "1");
    await expect(page.locator(".aether-wordmark")).toHaveCSS(
      "color",
      "rgb(181, 34, 36)",
    );
    for (const destination of await page.locator(".destination").all())
      await expect(destination).toBeHidden();
  }
  await context.close();
});
test("mouse clicks do not pin portfolio hover states", async ({ page }) => {
  await page.goto("/");
  const button = page.locator(".pavilion button");
  await button.click();
  await page.locator("header").hover();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".pavilion")).not.toHaveClass(/is-open/);
  await expect(page.locator(".pavilion .details")).toHaveCSS("opacity", "0");
  await expect(page.locator(".pavilion")).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
});
test("touch details close on a second tap or outside tap", async ({
  browser,
}) => {
  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    baseURL: process.env.TEST_URL || "http://127.0.0.1:4173",
  });
  const page = await context.newPage();
  await page.goto("/");
  const button = page.locator(".pavilion button");
  await button.tap();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await button.tap();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".pavilion")).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  await button.tap();
  await page.locator("header").tap();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".pavilion")).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  await context.close();
});
test("Escape dismisses keyboard-opened portfolio details", async ({ page }) => {
  await page.goto("/");
  for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
  const button = page.locator(".pavilion button");
  await expect(button).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".pavilion .details")).toHaveCSS("opacity", "0");
});
test("Aether uses the requested self-hosted Fredoka composition", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const mark = page.locator(".aether-wordmark");
  await expect(mark.locator(":scope > div").nth(0)).toHaveText("aether");
  await expect(mark.locator(":scope > div").nth(1)).toHaveText("rootaudio");
  await expect(mark).toHaveCSS("font-weight", "600");
  await expect(mark).toHaveCSS("font-family", "Fredoka, sans-serif");
  await expect(mark).toHaveCSS("letter-spacing", "-1.76px");
  await expect(mark).toHaveCSS("line-height", "37.4px");
  await expect(mark.locator(".aether-audio")).toHaveCSS("font-size", "14.52px");
  await expect(mark.locator(".aether-audio")).toHaveCSS(
    "vertical-align",
    "baseline",
  );
  expect(
    await page.evaluate(
      () => [...document.fonts].find((f) => f.family === "Fredoka").status,
    ),
  ).toBe("loaded");
  await expect(mark).toHaveCSS(
    "color",
    colorPreview ? "rgb(181, 34, 36)" : "rgb(0, 0, 0)",
  );
  await page.locator(".aether button").hover();
  await expect(mark).toHaveCSS("color", "rgb(181, 34, 36)");
});
test("image brands respect the colour preview toggle and interaction states", async ({
  page,
}) => {
  await page.goto("/");
  for (const id of [
    "alumn",
    "commonstate",
    "pocketpixels",
    "additionalwork",
    "bizzi",
  ]) {
    const artwork = page.locator(`.${id} .brand-artwork`);
    const link = page.locator(`.${id} .cell-link`);
    await expect(artwork).toHaveCSS(
      "filter",
      colorPreview ? "grayscale(0)" : "grayscale(1)",
    );
    await link.hover();
    await expect(artwork).toHaveCSS("filter", "grayscale(0)");
    await page.locator("header").hover();
    await expect(artwork).toHaveCSS(
      "filter",
      colorPreview ? "grayscale(0)" : "grayscale(1)",
    );
    await link.focus();
    await expect(artwork).toHaveCSS("filter", "grayscale(0)");
    await link.blur();
  }
});
test("supplied image assets load without placeholder wordmarks", async ({
  page,
}) => {
  await page.goto("/");
  for (const id of [
    "lostnfound",
    "hyrax",
    "commonstate",
    "pocketpixels",
    "additionalwork",
    "bizzi",
  ]) {
    const image = page.locator(`.${id} .identity img`);
    expect(await image.evaluate((e) => e.complete && e.naturalWidth > 0)).toBe(
      true,
    );
    await expect(page.locator(`.${id} .identity span`)).toHaveCount(0);
  }
  await expect(page.locator(".commonstate .cell-link")).toHaveAttribute(
    "href",
    "https://commonstate.dev",
  );
  await expect(page.locator(".pocketpixels .details p")).toHaveCount(0);
});
test("homepage contains only header, portfolio and copyright", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.locator(".index, .directory-label, .directory-note, main h1"),
  ).toHaveCount(0);
  await expect(page.locator("main > *")).toHaveCount(1);
  await expect(page.locator("main > .portfolio")).toHaveCount(1);
  await expect(page.locator("footer")).toHaveText(
    "© 2026 The Wunderkind Group",
  );
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).backgroundColor,
    ),
  ).toBe("rgb(255, 255, 255)");
});
for (const [width, height] of [
  [1366, 768],
  [1440, 900],
  [1536, 864],
]) {
  test(`complete four-column directory fits ${width} × ${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const grid = page.locator(".portfolio");
    expect(
      (
        await grid.evaluate((e) => getComputedStyle(e).gridTemplateColumns)
      ).split(" "),
    ).toHaveLength(4);
    const cell = await page.locator(".cell").first().boundingBox();
    expect(cell.height / (cell.width / 1.19)).toBeCloseTo(0.75, 2);
    expect(
      await page
        .locator("footer")
        .evaluate((e) => e.getBoundingClientRect().bottom),
    ).toBeLessThanOrEqual(height);
    await page.screenshot({
      path: `test-results/compact-${width}.png`,
      fullPage: true,
    });
  });
}
test("pages meet automated accessibility checks", async ({ page }) => {
  for (const route of ["/", "/about", "/careers", "/contact", "/lostnfound"]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  }
});
test("exact directory, correct order and approved destinations", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".cell")).toHaveCount(12);
  await expect(page.locator(".cell h2")).toHaveText(entries.map((p) => p.name));
  for (const entry of entries) {
    const card = page.locator(".cell." + entry.id);
    if (entry.url)
      await expect(card.locator("a")).toHaveAttribute("href", entry.url);
    else await expect(card.locator("a")).toHaveCount(0);
  }
  await expect(page.locator(".pocketpixels .details p")).toHaveCount(0);
});
test("keyboard reveals details and permits direct navigation", async ({
  page,
}) => {
  await page.goto("/");
  const button = page.locator(".pavilion button");
  await button.focus();
  await expect(page.locator(".pavilion .details")).toHaveCSS("opacity", "1");
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.locator(".lostnfound .cell-link").focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/lostnfound\/?$/);
  await expect(page.getByRole("heading", {name:"lostnfound. releases",exact:true})).toBeVisible();
});
test("supporting pages and unknown routes", async ({ page, request }) => {
  for (const route of ["about", "careers", "contact", "lostnfound"]) {
    const response = await page.goto("/" + route);
    expect(response.status()).toBe(200);
    await expect(page.locator("main h1")).toBeVisible();
  }
  expect((await request.get("/not-a-real-page")).status()).toBe(404);
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect((await request.get("/robots.txt")).status()).toBe(200);
});
for (const width of [360, 390, 768, 1440])
  test(`responsive layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const boxes = await page.locator(".cell").evaluateAll((c) =>
      c.map((e) => {
        const b = e.getBoundingClientRect();
        return [b.width, b.height];
      }),
    );
    for (const box of boxes) {
      expect(Math.abs(box[0] - boxes[0][0])).toBeLessThan(1);
      expect(Math.abs(box[1] - boxes[0][1])).toBeLessThan(1);
    }
    for (const link of await page.locator(".cell-link").all()) {
      const box = await link.boundingBox();
      expect(box.width).toBeGreaterThan(44);
      expect(box.height).toBeGreaterThan(44);
    }
    await page.screenshot({
      path: `test-results/home-${width}.png`,
      fullPage: true,
    });
  });
test("touch reveals descriptions and unlinked cells toggle", async ({
  browser,
}) => {
  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(".hyrax .details")).toHaveCSS("opacity", "1");
  await page.locator(".pavilion button").tap();
  await expect(page.locator(".pavilion button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await context.close();
});
