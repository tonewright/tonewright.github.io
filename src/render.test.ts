import assert from "node:assert/strict";
import { test } from "node:test";
import { render, type Content } from "./render.ts";
import { groups } from "./projects.ts";

const example: Content = {
  schema: 1,
  stamp: {
    repo: "tonewright/overtone-releases", site: "tonewright/tonewright.github.io", domain: "tonewright.dev",
    discord: "https://discord.gg/example", kofi: "https://ko-fi.com/example", timbre: null, runtime: null,
    mcp: null, setup: null,
  },
  guides: [{ name: "GETTING-STARTED", title: "Start", kind: "tutorial", summary: "First steps",
    steps: ["Install"], html: "<h2>1. Install</h2>" }],
  images: [], news: [], terms: "Terms", licences: [],
};

test("a standalone build has a catalogue, canonical URLs and no unpublished demo links", () => {
  const pages = render(example);
  for (const html of pages.values()) assert.match(html, /href="(?:https:\/\/tonewright.dev\/)?projects.html"/);
  const projects = pages.get("projects.html")!;
  for (const [, list] of groups) for (const name of list)
    assert.ok(projects.includes(`href="https://github.com/tonewright/${name.toLowerCase()}"`));
  assert.match(projects, /href="https:\/\/github.com\/tonewright\/tactile"/);
  assert.doesNotMatch(projects, /demos\/tactile/);
  assert.match(render(example, true).get("projects.html")!, /href="demos\/tactile\/index.html"/);
  assert.match(render(example, true).get("projects.html")!, /tonewright\/tactile\/tree\/[a-f0-9]{40}/);
  assert.match(pages.get("getting-started.html")!, /id="1-install"/);
});

test("reject malformed inputs before writing pages", () => {
  assert.throws(() => render({ ...example, schema: 0 as 1 }));
  assert.throws(() => render({ ...example, images: ["../other.png"] }));
  assert.throws(() => render({ ...example, guides: [...example.guides, ...example.guides] }));
  assert.throws(() => render({ ...example, stamp: { ...example.stamp, domain: "example.com" } }));
});

test("the header links the community and support follows reading or browsing", () => {
  for (const [file, html] of render(example, true)) {
    assert.ok(html.includes('class="github" href="https://github.com/tonewright"'));
    assert.ok(html.includes(`class="discord" href="${example.stamp.discord}"`));
    assert.ok(html.includes(`class="support" href="${example.stamp.kofi}"`));
    assert.match(html, /class="support"[^>]*aria-label="[^"]*Ko-fi[^"]*"[^>]*><img src="[^"]*ko-fi.png" alt=""[^>]*><span>Ko-fi<\/span>/);
    const show = file === "getting-started.html" || file.endsWith("projects.html");
    assert.equal(html.split('<aside class="patron"').length - 1, Number(show), file);
    if (show) assert.ok(html.split('<aside class="patron"')[1].split('</aside>')[0]
      .includes(`href="${example.stamp.kofi}"`));
  }
});
