import assert from "node:assert/strict";
import { test } from "node:test";
import { guidesPage } from "./guide-pages.ts";
import { anchored, slug } from "./guides.ts";

test("headings get GitHub's anchors, a repeated one numbered, and the second-level ones make the page's contents", () => {
  const { html, contents } = anchored('<h2 dir="auto">The first time, from Timbre</h2><h3>In game</h3><h2>Notes</h2><h2>Notes</h2><h2>Switches: <code>[option]</code>\n</h2>');
  assert.deepEqual(contents.map((c) => c.id), ["the-first-time-from-timbre", "notes", "notes-1", "switches-option"]);
  assert.equal(contents[3].text, "Switches: [option]");
  assert.equal(html.includes('<h3 id="in-game">'), true);
  assert.equal(slug("Remove <code>Overtone</code>?"), "remove-overtone");
  assert.equal(slug("Hide: <code>[remove.&lt;key&gt;]</code>"), "hide-removekey");
});

test("the index groups by slug, preserves code spans and links to matching sections", () => {
  const guide = (name: string, summary = "") => ({ name, kind: "how-to", title: name.toLowerCase(), summary, steps: [], html: "<h2>First steps</h2>" });
  const s = { repo: "o/r", site: "o/s", domain: null, discord: "https://discord.gg/d", kofi: "https://ko-fi.com/k", timbre: null, runtime: null, mcp: null, setup: null };
  const html = guidesPage([guide("PLAY"), guide("ADD-MODS", "Edit `overtone.mod.toml` <b>here</b>."), guide("NEW")], s);
  assert.ok(html.includes('data-title="Playing with mods"'));
  assert.ok(html.includes('href="play.html#first-steps"'));
  assert.ok(html.includes('Edit <code>overtone.mod.toml</code> &lt;b&gt;here&lt;/b&gt;.'));
  assert.ok(html.includes('data-topic="more"><a class="res" href="new.html"'));
  assert.ok(!html.includes('href="getting-started.html"'));
  assert.ok(!html.includes('href="paint.html"'));
});
