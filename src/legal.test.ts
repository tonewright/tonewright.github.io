import assert from "node:assert/strict";
import { test } from "node:test";
import { licencesPage, termsPage } from "./legal.ts";

const stamp = { repo: "Tonewright/releases", site: "Tonewright/site", domain: null, discord: "https://discord.gg/d", kofi: "https://ko-fi.com/k", timbre: "26.1014.1", runtime: null, mcp: null, setup: null };

test("the terms page leads with the file's first line, joins each paragraph's lines, and links NOTICES.txt to the licences", () => {
  const page = termsPage("Terms of the beta\r\n\r\nYou may use them\r\non your computers.\r\n\r\nListed in NOTICES.txt beside this file.\r\n", stamp);
  assert.match(page, /<h1>Terms<\/h1>\s*<p>Terms of the beta<\/p>/);
  assert.match(page, /<p>You may use them on your computers\.<\/p>/);
  assert.match(page, /<p>Listed in <a href="licences.html">NOTICES.txt<\/a> beside this file\.<\/p>/);
});

test("the licences page counts each product's components by licence, links its NOTICES.txt, and says when no release shipped any", () => {
  const page = licencesPage([{ product: "Timbre", version: "26.1014.1", names: 3, licences: [["MIT",2],["Other licences",2]], url: "https://x/NOTICES.txt" }, { product: "MCP server", version: "26.1014.1", names: 1, licences: [["MIT",1]], url: "https://y" }], stamp);
  assert.match(page, /<p>Timbre includes 3 third-party components, under the licences below\. <a href="https:\/\/x\/NOTICES.txt">NOTICES.txt<\/a>/);
  assert.match(page, /<ul><li><span>MIT<\/span><span>2<\/span><\/li><li><span>Other licences<\/span><span>2<\/span><\/li><\/ul>/);
  assert.match(page, /MCP server includes 1 third-party component,[^]*<li><span>MIT<\/span><span>1<\/span><\/li><\/ul>/);
  assert.match(licencesPage([], stamp), /No release has shipped its notices yet/);
});
