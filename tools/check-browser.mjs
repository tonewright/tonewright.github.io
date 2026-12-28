// Use an installed Chrome. The guide and catalogue must work without third-party requests.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright-core";
import { LANGUAGES } from "../src/languages.ts";

const root = resolve(process.argv[2] ?? "dist");
const url = file => pathToFileURL(resolve(root, file)).href;
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ offline: true });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("request", r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
  // Words are longer in some languages, and no line may push a page wider than its window.
  await Promise.all(LANGUAGES.filter(l => l.folder).map(async l => {
    const own = await browser.newPage({ offline: true });
    own.on("pageerror", e => errors.push(e.message));
    own.on("request", r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
    for (const name of readdirSync(resolve(root, l.folder)).filter(name => name.endsWith(".html"))) {
      const file = l.folder + name;
      await own.goto(url(file));
      for (const width of [320, 375, 481, 761, 861, 1392]) {
        await own.setViewportSize({ width, height: 900 });
        const wide = await own.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => {
          const bar = [...document.querySelectorAll("header .brand, header .links a, header summary, header .wrap > .btn")].map(a => a.getBoundingClientRect()).filter(r => r.width);
          const cup = document.querySelector("header .support img");
          done(cup.checkVisibility() && cup.getBoundingClientRect().width < 15 || document.documentElement.scrollWidth > innerWidth + 1 || bar.at(-1).right > innerWidth + 1 || bar.some((r, i) => i && r.left < bar[i - 1].right - 1));
        }))));
        assert.ok(!wide, `${file} overflows at ${width}px`);
      }
    }
    await own.goto(url(l.folder + "terms.html"));
    await own.focus(".langs summary");
    await own.keyboard.press("Enter");
    for (let i = 0; i <= LANGUAGES.length; i++) await own.keyboard.press("Tab");
    assert.equal(await own.evaluate(() => document.querySelector(".langs").open), false, "The language menu stays over the page");
    await own.click(".langs summary");
    await own.click('.langs a[lang="en"]');
    await own.waitForURL(url("terms.html"));
    await own.close();
  }));
  for (const file of ["projects.html", "guides.html"]) {
    await page.goto(url(file));
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 355, 356, 375, 393, 516, 581, 760, 761, 851, 861, 951, 1101, 1392]) {
      await page.setViewportSize({ width, height: 900 });
      const support = page.getByRole("link", { name: "Support on Ko-fi" }).and(page.locator("header .support"));
      assert.ok(await support.locator("img").isVisible());
      assert.equal(await support.locator("span").isVisible(), width > 760);
      const overflow = await page.evaluate(() => Math.max(document.documentElement.scrollWidth,
        ...[...document.querySelectorAll("header.nav a:not(.langs a), header.nav summary, .tasks a")].map(a => a.getBoundingClientRect().right)) - innerWidth);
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
  console.log(`Verified ${count} guides, keyboard search, heading links, desktop/mobile navigation and ${LANGUAGES.length} languages.`);
} finally {
  await browser.close();
}
