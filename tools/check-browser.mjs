// Use an installed Chrome. The guide and catalogue must work without third-party requests.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { chromium } from "playwright-core";

const root = resolve(process.argv[2] ?? "dist");
const url = file => pathToFileURL(resolve(root, file)).href;
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ offline: true });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("request", r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
  for (const file of ["projects.html", "guides.html"]) {
    await page.goto(url(file));
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 355, 356, 375, 393, 516, 581, 760, 761, 851, 861, 951, 1101, 1392]) {
      await page.setViewportSize({ width, height: 900 });
      const support = page.getByRole("link", { name: "Support on Ko-fi" }).and(page.locator("header .support"));
      assert.ok(await support.locator("img").isVisible());
      assert.equal(await support.locator("span").isVisible(), width > 760);
      const overflow = await page.evaluate(() => Math.max(document.documentElement.scrollWidth,
        ...[...document.querySelectorAll("header.nav a, .tasks a")].map(a => a.getBoundingClientRect().right)) - innerWidth);
      assert.ok(overflow <= 1, `${file} overflows at ${width}px`);
    }
  }
  const visible = page.locator(".results article:visible");
  const count = await visible.count();
  assert.ok(count > 0);
  await page.click('[data-group="paint"]');
  assert.equal(await visible.count(), Number(await page.innerText('[data-group="paint"] span')));
  await page.keyboard.press("/");
  assert.equal(await page.evaluate(() => document.activeElement.id), "query");
  await page.keyboard.type("zzzznomatch");
  await page.click("#none button");
  assert.equal(await visible.count(), count);
  const section = page.locator('a.deep[href^="paint.html#"]').first();
  const heading = await section.textContent();
  assert.ok(heading?.length);
  await page.fill("#query", heading);
  await section.click();
  await page.waitForFunction(() => !!location.hash && !!document.getElementById(decodeURIComponent(location.hash.slice(1))));
  await page.fill("#query", "paint");
  await page.press("#query", "Enter");
  await page.waitForURL(/guides\.html\?q=paint/);
  assert.ok(await visible.count() > 0);
  assert.deepEqual(errors, []);
  console.log(`Verified ${count} guides, keyboard search, heading links and desktop/mobile navigation.`);
} finally {
  await browser.close();
}
