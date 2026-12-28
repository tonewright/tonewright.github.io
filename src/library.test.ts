import assert from "node:assert/strict";
import { test } from "node:test";
import { page } from "./guides.ts";
import { ENGLISH, LANGUAGES } from "./languages.ts";
import { faults, outdated, read, relinked, rendered, type Source } from "./library.ts";
import { render } from "./render.ts";

const DE = LANGUAGES.find((l) => l.tag === "de")!;
const head = (more: string) => `---\n${more}\nsummary: "One thing: done."\n---\n\n`;
const PLAY = read("PLAY", ENGLISH, head("kind: how-to") + "# Play\n\nFirst.\n\n## Before you start\n\nSee [mods](ADD-MODS.md#one).\n\n### Keys\n\n![A key](../images/key.webp)\n\n## Next\n\n[Again](#keys)\n");
const MODS = read("ADD-MODS", ENGLISH, head("kind: reference") + "# Add mods\n\n## One\n\n## Next\n");
const english = new Map([PLAY, MODS].map((g) => [g.name, g]));
const said = (s: Source) => faults(s, english, new Set(["key.webp"]));
const german = (body: string, from = PLAY.digest) => read("PLAY", DE, `---\r\nfrom: ${from}\r\nsummary: Kurz.\r\n---\r\n${body}`);
const SPIELEN = "# Spielen\n\nZuerst.\n\n## Bevor du anfängst\n\nSiehe [Mods](ADD-MODS.md#one).\n\n### Tasten\n\n![Eine Taste](../images/key.webp)\n\n## Weiter\n\n[Noch einmal](#keys)\n";

test("a guide's head gives its kind and summary, its first heading its title, and neither is in its body", () => {
  assert.deepEqual([PLAY.kind, PLAY.summary, PLAY.title, PLAY.body.startsWith("First.")], ["how-to", "One thing: done.", "Play", true]);
  assert.equal(german(SPIELEN).summary, "Kurz.");
  const text = "---\nkind: how-to\n---\n# A\n";
  assert.equal(read("A", ENGLISH, text).digest, read("A", ENGLISH, text.replaceAll("\n", "\r\n")).digest);
});

test("an English guide keeps its kind's sections, links what a reader can open and gives no character a gender", () => {
  assert.deepEqual([...said(PLAY), ...said(MODS)], []);
  const of = (kind: string, body: string) => said(read("X", ENGLISH, head(`kind: ${kind}`) + `# X\n\n${body}`)).join("\n");
  assert.match(of("essay", "## Next"), /has no `kind:`/);
  assert.match(of("reference", "## One"), /has no `## Next`/);
  assert.match(of("reference", "## Next\n\n## More"), /`## More` after `## Next`/);
  assert.match(of("reference", "## For authors\n\n## Next"), /`## For authors` before `## Next`/);
  assert.equal(of("reference", "## Next\n\n## For authors"), "");
  assert.match(of("how-to", "## Next"), /does not open with `## Before you start`/);
  assert.match(of("tutorial", "## Before you start\n\n## Install\n\n## Next"), /`## Install` among its steps/);
  assert.equal(of("tutorial", "## Before you start\n\n## 1. Install\n\n## Next"), "");
  assert.match(of("reference", "[a](../README.md)\n\n## Next"), /links to \.\.\/README\.md/);
  assert.match(of("reference", "[a](javascript:alert)\n\n## Next"), /links to javascript/);
  assert.match(of("reference", "[a](GONE.md)\n\n## Next"), /links to GONE\.md, which is no guide/);
  assert.match(of("reference", "![a](../images/gone.webp)\n\n## Next"), /guides\/images does not hold/);
  assert.match(of("reference", "Dress her.\n\n## Next"), /says `her`/);
  assert.equal(of("reference", "```sh\n## One\n[a](GONE.md)\n```\n\n`[b](GONE.md)`\n\n## Next"), "");
});

test("a translation says which English it was made from and keeps its headings and links while that is the English", () => {
  assert.deepEqual(said(german(SPIELEN)), []);
  assert.match(said(german(SPIELEN, "")).join(), new RegExp(`put \`from: ${PLAY.digest}\``));
  assert.match(said(german(SPIELEN.replace("### Tasten", "Tasten"))).join(), /lacks the English's `### Keys`/);
  assert.match(said(german(SPIELEN + "\n## Mehr\n")).join(), /has `## Mehr`/);
  assert.match(said(german(SPIELEN.replace("#one", "#eins"))).join(), /ADD-MODS\.md#eins, which the English does not/);
  assert.match(said(read("GONE", DE, SPIELEN)).join(), /translates no English guide/);
});

test("a change of the English leaves its translation standing, said to be out of date", () => {
  const old = german(SPIELEN.replace("### Tasten", "Tasten"), "0123456789ab");
  assert.deepEqual(said(old), []);
  assert.deepEqual(outdated([PLAY, MODS, old]).map((o) => [o.guide.title, o.digest]), [["Spielen", PLAY.digest]]);
  assert.deepEqual(outdated([PLAY, MODS, german(SPIELEN)]), []);
});

test("a link leads to the guide in the reader's language where there is one, else to the English, and pictures are shared", () => {
  const all = [PLAY, MODS, german(SPIELEN)];
  assert.equal(relinked('[a](PLAY.md#x "Play") [b](<ADD-MODS.md>)', DE, all), '[a](play.html#x "Play") [b](../add-mods.html)');
  const text = "[a](ADD-MODS.md#one) [b](PLAY.md) [c](GONE.md) ![d](../images/key.webp)";
  assert.equal(relinked(text, ENGLISH, all), "[a](add-mods.html#one) [b](play.html) [c](guides.html) ![d](images/key.webp)");
  assert.equal(relinked(text, DE, all), "[a](../add-mods.html#one) [b](play.html) [c](../guides.html) ![d](../images/key.webp)");
});

const stamp = { repo: "tonewright/overtone-releases", site: "tonewright/tonewright.github.io", domain: "overtone.tools", discord: "https://discord.gg/d", kofi: "https://ko-fi.com/k", timbre: "26.1.0", runtime: "26.2.0", mcp: null, setup: null };
const html = async (markdown: string) => markdown.replace(/^(#{2,3}) (.+)$/gm, (_, h: string, t: string) => `<h${h.length} class="heading-element">${t}</h${h.length}><a id="user-content-x" class="anchor" href="#x"><span></span></a>`);

test("a translated guide is in its language's index, menu and links, its sections at the English addresses", async () => {
  const pages = render({ schema: 1, stamp, news: [], terms: "Terms", licences: [] }, await rendered([PLAY, MODS, german(SPIELEN)], html));
  const [guide, index, front] = ["de/play.html", "de/guides.html", "de/index.html"].map((f) => pages.get(f)!);
  assert.match(guide, /<h2 class="heading-element" id="before-you-start">[^]*?Bevor du anfängst<\/h2>[^]*<h3[^>]* id="keys">/);
  assert.doesNotMatch(guide, /user-content-|class="outdated/);
  assert.match(guide, /href="#before-you-start">Bevor du anfängst<\/a>/);
  assert.match(guide, /Gilt für Timbre 26\.1\.0 und Overtone 26\.2\.0\./);
  assert.match(guide, /github\.io\/edit\/main\/guides\/de\/PLAY\.md">Diese Übersetzung verbessern/);
  assert.match(guide, /href="\.\.\/add-mods\.html" hreflang="en"><span lang="en">Add mods<\/span> <small class="en"/);
  assert.match(index, /<a class="res" href="play\.html"><b>Spielen<\/b>/);
  assert.match(index, /<a class="res" href="\.\.\/add-mods\.html" hreflang="en"><b><span lang="en">Add mods<\/span> <small class="en"/);
  assert.match(front, /<a href="guides\.html">Anleitungen<\/a>/);
  assert.match(pages.get("play.html")!, /hreflang="de" href="https:\/\/overtone\.tools\/de\/play\.html"/);
  assert.match(pages.get("play.html")!, /href="de\/play\.html" lang="de"[^]*CONTRIBUTING\.md#translate-a-guide/);
  assert.match(pages.get("add-mods.html")!, /href="de\/index\.html" lang="de"/);
  assert.equal(pages.has("ja/guides.html") || pages.has("de/" + page("ADD-MODS")), false);
  const old = render({ schema: 1, stamp, news: [], terms: "Terms", licences: [] }, await rendered([PLAY, MODS, german(SPIELEN.replace("### Tasten", "Tasten"), "0123456789ab")], html)).get("de/play.html")!;
  assert.match(old, /class="outdated rise" role="note">[^<]*<a class="link" href="\.\.\/play\.html" hreflang="en">Auf Englisch lesen/);
  assert.match(old, /id="bevor-du-anfängst"/);
});
