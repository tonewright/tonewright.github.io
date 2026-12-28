import assert from "node:assert/strict";
import { test } from "node:test";
import { spoken } from "./front.ts";
import { ENGLISH, LANGUAGES, TERMS_TRANSLATED } from "./languages.ts";
import { termsDigest, termsPage } from "./legal.ts";
import { newsPage } from "./news.ts";
import { type Content, render } from "./render.ts";
import { EVERYWHERE, sitemap } from "./site.ts";
import { unsaid } from "./unsaid.ts";

const stamp = { repo: "tonewright/overtone-releases", site: "tonewright/tonewright.github.io", domain: "overtone.tools", discord: "https://discord.gg/d", kofi: "https://ko-fi.com/k", timbre: null, runtime: null, mcp: null, setup: null };
const content: Content = {
  schema: 1, stamp, images: [], news: [], terms: "Terms", licences: [],
  guides: [{ name: "FROM-WWMI", title: "From WWMI", kind: "how-to", summary: "", steps: [], html: "<h2>One</h2>" }],
};
const others = LANGUAGES.filter((l) => l !== ENGLISH);

/** The names no text says, as the other languages write them. */
const ELSEWHERE = /鸣潮|鳴潮|(?<!\p{L})명조|绝区零|ゼンレスゾーンゼロ|젠레스|原神|(?<!\p{L})원신|Геншин|Вутерінг|崩坏[：:3]|崩壊[：:3]|붕괴\s?[:3]|Хонкай|库洛|クロゲームズ|쿠로\s?게임즈|米哈游|미호요|호요버스|反作弊|アンチチート|안티\s?치트|античіт|antitrampas/iu;

/** A language's text as its texts by their place, each function's with what it was given in it. */
const texts = (x: unknown, at = ""): [string, string][] => {
  if (typeof x === "string") return [[at, x]];
  if (typeof x === "function") {
    const link = /translated$/.test(at);
    const given = link ? [(t: string) => `[${t}]`] : /includes$/.test(at) ? ["{one}", 7] : Array.from({ length: x.length }, (_, i) => `{${i}}`);
    const told: string = x(...given);
    for (const g of given) assert.ok(link ? /\[.+\]/.test(told) : told.includes(String(g)), `${at} drops ${g}`);
    return [[at, told]];
  }
  return Object.entries(x as object).flatMap(([k, v]) => texts(v, `${at}.${k}`));
};

test("every language says everything English does, list for list, and names no game", () => {
  const places = texts(ENGLISH.words).map(([at]) => at);
  for (const l of others) {
    const said = texts(l.words);
    assert.deepEqual(said.map(([at]) => at), places, l.tag);
    for (const [at, text] of [...said, ...Object.entries(l.terms)]) {
      assert.ok(text.trim(), l.tag + at);
      assert.equal(unsaid(text) ?? ELSEWHERE.exec(text)?.[0], undefined, l.tag + at);
    }
    assert.equal(l.words.front.say.split("*").length, 5, l.tag);
  }
});

test("the English text gives no character a gender", () => {
  for (const [at, text] of texts(ENGLISH.words)) assert.doesNotMatch(text, /\b(?:she|hers?|herself|he|him|his|himself)\b/i, at);
});

test("every page but the guides is in every language, naming its own address and each of the others", () => {
  const pages = render(content, true);
  assert.equal(pages.size, LANGUAGES.length * EVERYWHERE.length + 3);
  const alternates = (html: string) => [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => `${m[1]} ${m[2]}`);
  for (const file of EVERYWHERE) {
    const path = file === "index.html" ? "" : file;
    const all = [...LANGUAGES.map((l) => `${l.tag} https://overtone.tools/${l.folder}${path}`), `x-default https://overtone.tools/${path}`];
    for (const l of LANGUAGES) {
      const html = pages.get(l.folder + file)!;
      assert.match(html, new RegExp(`<html lang="${l.tag}">`));
      assert.ok(html.includes(`<link rel="canonical" href="https://overtone.tools/${l.folder}${path}">`), l.folder + file);
      assert.deepEqual(alternates(html), all, l.folder + file);
    }
  }
  assert.deepEqual(alternates(pages.get("from-wwmi.html")!), []);
  assert.match(sitemap(["index.html", "de/index.html", "de/terms.html"], stamp), /tools\/<\/loc>[^]*tools\/de\/<\/loc>[^]*tools\/de\/terms.html<\/loc>/);
});

test("the menu keeps the page where it is translated and leads a guide to the other languages' front pages", () => {
  const pages = render(content);
  const menu = (file: string) => [...pages.get(file)!.match(/<details class="langs">[^]*?<\/details>/)![0].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(menu("de/terms.html").slice(0, 2), ["../terms.html", "../zh/terms.html"]);
  assert.deepEqual(menu("from-wwmi.html").slice(0, 2), ["from-wwmi.html", "zh/index.html"]);
  assert.deepEqual(menu("404.html").slice(0, 2), ["https://overtone.tools/index.html", "https://overtone.tools/zh/index.html"]);
});

test("a link to a guide says it is in English on every page that is not", () => {
  for (const [file, html] of render(content)) {
    const translated = others.some((l) => file.startsWith(l.folder));
    for (const [link] of html.matchAll(/<a [^>]*href="[^"]*(?:guides|from-wwmi)\.html"[^>]*>/g)) {
      if (translated) assert.match(link, /hreflang="en"/, file);
    }
    for (const [, inside] of html.matchAll(/<a [^>]*href="[^"]*(?:guides|from-wwmi)\.html" hreflang="en"(?: aria-current="page")?>([^]*?)<\/a>/g)) assert.match(inside, /<small class="en"/, file);
    assert.equal(html.includes('<small class="en"'), translated, file);
  }
});

test("translated terms say the English ones apply, and English shows in their place once it changes", () => {
  const de = others.find((l) => l.tag === "de")!;
  const now = termsPage("Terms\n\nText.", stamp, de, true);
  assert.match(now, /Maßgeblich ist die <a href="\.\.\/terms\.html" hreflang="en">englische Fassung<\/a>/);
  assert.match(now, /<p>[^<]*<a href="licences\.html">NOTICES\.txt<\/a>/);
  assert.equal(now.match(/<article[^]*<\/article>/)![0].match(/<p>/g)!.length, 12);
  assert.doesNotMatch(now, /<p lang="en">|noch nicht übersetzt/);
  for (const l of others) assert.equal(l.terms.length, 13, l.tag);
  const changed = termsPage("Terms\n\nNew text.", stamp, de);
  assert.match(changed, /noch nicht übersetzt[^]*<p lang="en">New text\.<\/p>/);
  assert.equal(termsDigest("A\r\nb\r\n\r\nc"), termsDigest("A b\n\nc\n"));
  assert.match(TERMS_TRANSLATED, /^[0-9a-f]{16}$/);
});

test("release notes stay marked as English under a day in the reader's language", () => {
  const de = others.find((l) => l.tag === "de")!;
  const page = newsPage([{ product: "timbre", title: "Timbre 26.105.0", version: "26.105.0", page: "p", html: "<p>Told</p>" }], stamp, de);
  assert.match(page, /<time datetime="2026-01-05">5\. Januar<\/time>[^]*<div class="rel__told" lang="en"><p>Told<\/p><\/div>/);
});

test("the scroll's text is cut into words with or without spaces, punctuation kept with its word", () => {
  assert.equal(spoken("Drop it on *it.* Now", "en"), '<span>Drop </span><span>it </span><span>on </span><span class="gold">it. </span><span>Now</span>');
  const cut = [...spoken("拖入一个模组。", "zh-Hans").matchAll(/<span>([^<]+)<\/span>/g)].map((m) => m[1]);
  assert.equal(cut.join(""), "拖入一个模组。");
  assert.ok(cut.length > 2);
});
