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

test("the guides' index starts from the first guide with its numbered sections, its group's other guides kept, and a summary's code spans are shown as code and anything else of it as text", () => {
  const guide = (name: string, summary = "", body = "") => ({ name, kind: "how-to" as const, title: name.toLowerCase(), summary, steps: [...body.matchAll(/^## \d+\. (.+)$/gm)].map(m => m[1]), html: "" });
  const s = { repo: "o/r", site: "o/s", domain: null, discord: "https://discord.gg/d", kofi: "https://ko-fi.com/k", timbre: null, runtime: null, mcp: null, setup: null };
  const html = guidesPage([guide("PLAY", "", "## Before you start\n\n## 1. Install `Timbre`\n\n## 2. Play\n\n## Next"), guide("ADD-MODS", "Edit `overtone.mod.toml` <b>here</b>.")], s);
  assert.match(html, /<a class="card start rise" href="play.html"[^]*?<ol><li>Install <code>Timbre<\/code><\/li><li>Play<\/li><\/ol>/);
  assert.match(html, /<h2>Play with mods<\/h2>[^]*?href="add-mods.html"/);
  assert.equal(html.includes("Edit <code>overtone.mod.toml</code> &lt;b&gt;here&lt;/b&gt;."), true);
  assert.match(html, /data-text="add-mods edit `overtone.mod.toml` &lt;b&gt;here&lt;\/b&gt;."/);
});
