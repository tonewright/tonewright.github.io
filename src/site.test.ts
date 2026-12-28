import assert from "node:assert/strict";
import { test } from "node:test";
import { guidePage } from "./guide-pages.ts";
import { newsPage, releaseDay } from "./news.ts";
import { termsPage } from "./legal.ts";
import { notFoundPage, sitemap } from "./site.ts";

const stamp = { repo: "o/r", site: "Tonewright/site", domain: null, discord: "https://discord.gg/d", kofi: "https://ko-fi.com/k", timbre: null, runtime: null, mcp: null, setup: null };

test("a page names its address on the site and previews with the site's picture, and the not-found page links by full address", () => {
  const terms = termsPage("Terms\n\nText.", stamp);
  assert.match(terms, /<link rel="canonical" href="https:\/\/tonewright.github.io\/site\/terms.html">/);
  assert.match(terms, /<meta property="og:image" content="https:\/\/tonewright.github.io\/site\/preview.jpg">/);
  const missing = notFoundPage(stamp);
  assert.doesNotMatch(missing, /rel="canonical"|<base/);
  assert.match(missing, /<link rel="stylesheet" href="https:\/\/tonewright.github.io\/site\/style.css\?v=[0-9a-f]{10}">/);
  assert.match(missing, /<a class="skip" href="#main">/);
  assert.match(termsPage("Terms\n\nText.", { ...stamp, site: "Tonewright/tonewright.github.io" }), /<link rel="canonical" href="https:\/\/tonewright.github.io\/terms.html">/);
  assert.match(termsPage("Terms\n\nText.", { ...stamp, domain: "tonewright.dev" }), /<link rel="canonical" href="https:\/\/tonewright.dev\/terms.html">/);
});

test("every page links the Discord server and Ko-fi by their marks in the bar and by name in the footer, and the releases and their issues in the footer", () => {
  const page = termsPage("Terms\n\nText.", stamp);
  assert.match(page, /<a class="discord" href="https:\/\/discord.gg\/d" aria-label="Discord" title="Discord"><svg/);
  assert.match(page, /<a class="support" href="https:\/\/ko-fi.com\/k" aria-label="Support on Ko-fi" title="Support on Ko-fi"><svg/);
  assert.match(page, /<nav aria-label="Help"><p>Help<\/p><a href="guides.html">Guides<\/a><a href="https:\/\/github.com\/o\/r\/issues">Report a problem<\/a><a href="https:\/\/discord.gg\/d">Discord<\/a><a href="https:\/\/ko-fi.com\/k">Support on Ko-fi<\/a><\/nav>/);
  assert.match(page, /<a href="https:\/\/github.com\/o\/r\/releases">All releases<\/a>/);
});

test("the sitemap names every page but the not-found one, the front page by the site's address", () => {
  const map = sitemap(["index.html", "guides.html", "404.html", "style.css"], stamp);
  assert.deepEqual([...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]), ["https://tonewright.github.io/site/", "https://tonewright.github.io/site/guides.html"]);
});

test("What's new tells each run of releases made on one day under that day, newest first and the first the latest, each day's products in the order Timbre, Overtone, the MCP server, and says when none has told anything", () => {
  const release = (product: "timbre" | "runtime" | "mcp", title: string, tag: string) => ({ product, title, version: title.split(" ").at(-1)!, page: `https://github.com/o/r/releases/tag/${tag}`, html: `<p>${tag}</p>` });
  const page = newsPage(
    [
      release("timbre", "Timbre 26.1015.0", "timbre-v26.1015.0"),
      release("mcp", "Overtone MCP server 26.1014.0", "mcp-v26.1014.0"),
      release("runtime", "Overtone runtime 26.1014.1", "runtime-v26.1014.1"),
      release("timbre", "Timbre 26.105.0", "timbre-v26.105.0"),
      release("runtime", "Overtone runtime 26.1014.0", "runtime-v26.1014.0"),
    ],
    stamp,
  );
  const days = [...page.matchAll(/<time datetime="([^"]+)">([^<]+)<\/time><small>(\d+)<\/small>/g)].map((m) => `${m[1]} ${m[2]} ${m[3]}`);
  assert.deepEqual(days, ["2026-10-15 15 October 2026", "2026-10-14 14 October 2026", "2026-01-05 5 January 2026", "2026-10-14 14 October 2026"]);
  assert.equal(page.match(/class="latest"/g)?.length, 1);
  assert.ok(page.indexOf('class="latest"') < page.indexOf("timbre-v26.1015.0"));
  const told = [...page.matchAll(/data-p="(\w+)"[^]*?<span>([^<]+)<\/span><a href="[^"]+\/tag\/([^"]+)"/g)].map((m) => `${m[1]} ${m[2]} ${m[3]}`);
  assert.deepEqual(told.slice(1, 3), ["runtime 26.1014.1 runtime-v26.1014.1", "mcp 26.1014.0 mcp-v26.1014.0"]);
  assert.match(newsPage([], stamp), /No release has said what changed yet/);
});

test("a release's sections carry what they tell, a release with no highlight and one section sits small, and no release offers no filter", () => {
  const brief = newsPage([{ product: "mcp", title: "Overtone MCP server 26.1014.1", version: "26.1014.1", page: "p", html: '<h3 class="heading-element">Fixed</h3><ul><li>a</li></ul>' }], stamp);
  assert.match(brief, /<h3 class="heading-element" data-tag="fixed">Fixed<\/h3>/);
  assert.match(brief, /class="card rel small rise" data-p="mcp"><div class="rel__head"><i class="dot"><\/i><h2>MCP server<\/h2><span>26.1014.1<\/span><a href="p" aria-label="MCP server 26.1014.1 on GitHub">/);
  const told = (html: string) => newsPage([{ product: "timbre", title: "Timbre 26.1014.1", version: "26.1014.1", page: "p", html }], stamp);
  assert.match(told('<blockquote><p>Big</p></blockquote><h3 class="heading-element">New</h3>'), /class="card rel rise"/);
  assert.match(told('<h3 class="heading-element">New</h3><h3 class="heading-element">Fixed</h3>'), /class="card rel rise"/);
  assert.match(brief, /id="chips"/);
  assert.doesNotMatch(newsPage([], stamp), /id="chips"/);
});

test("a guide's numbered section shows its number apart, the page's contents name it without it and leave out what is for authors, and a step list continued after a picture keeps counting", () => {
  const g = { name: "GETTING-STARTED", kind: "tutorial" as const, title: "Getting started", summary: "", steps: [], html: "" };
  const html = '<h2 dir="auto" id="1-install"><a class="anchor" href="#1-install" aria-hidden="true">#</a>1. Install</h2><ol><li>a</li></ol><p><img src="a.png"></p><ol start="3"><li>c</li></ol><h2 id="next">Next</h2>';
  const page = guidePage(g, html, [{ id: "1-install", text: "1. Install" }, { id: "next", text: "Next" }, { id: "for-authors", text: "For authors: more" }], [g], stamp);
  assert.match(page, /<a class="anchor" href="#1-install" aria-hidden="true">#<\/a><span class="n">1<\/span>Install<\/h2>/);
  assert.match(page, /<p class="title">On this page<\/p><a href="#1-install">Install<\/a><a href="#next">Next<\/a><a class="report"/);
  assert.match(page, /<ol start="3" style="counter-reset: step 2">/);
  assert.match(page, /<span class="kind">Tutorial<\/span>/);
});

test("a guide's page lists the guides by the site's groups, in the order they are published, and steps to the one before and after it", () => {
  const guide = (name: string) => ({ name, kind: "how-to" as const, title: name.toLowerCase(), summary: "", steps: [], html: "" });
  const all = ["GETTING-STARTED", "PAINT", "PLAY", "TROUBLESHOOT", "OUTFITS"].map(guide);
  const page = guidePage(all[1], "", [], all, stamp);
  assert.match(page, /<p class="title">Start<\/p><a href="getting-started.html">getting-started<\/a><p class="title">Make mods<\/p><a href="paint.html" aria-current="page">paint<\/a><p class="title">Play with mods<\/p><a href="play.html">play<\/a><a href="outfits.html">outfits<\/a><p class="title">When something's wrong<\/p>/);
  assert.match(page, /<a class="card earlier" href="getting-started.html">[^]*?<a class="card later" href="play.html">/);
  assert.match(page, /<span>Make mods<\/span><\/p>/);
  assert.match(guidePage(all[0], "", [], [...all, guide("NEW-ONE")], stamp), /More guides[^]*href="new-one.html"/);
});

test("a release's day is read from its version, its month unpadded, and a version naming no day has none", () => {
  assert.deepEqual(releaseDay("26.1003.12"), { iso: "2026-10-03", day: "3 October", year: "2026" });
  assert.deepEqual(releaseDay("27.105.0"), { iso: "2027-01-05", day: "5 January", year: "2027" });
  for (const none of ["26.1303.0", "26.1000.0", "26.1032.0", "26.5.0", "1.2.3"]) assert.equal(releaseDay(none), null, none);
});
