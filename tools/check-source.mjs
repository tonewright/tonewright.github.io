// Check repository hygiene and documentation without downloading external links.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { posix } from "node:path";

const files = new Set(execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0").filter(Boolean));
const paths = new Set(files);
for (const path of files) {
  for (let dir = posix.dirname(path); dir !== "."; dir = posix.dirname(dir)) paths.add(dir);
}
const errors = [];
const conduct = "https://github.com/tonewright/.github/blob/main/CODE_OF_CONDUCT.md";
for (const doc of ["README.md", "AGENTS.md", "CLAUDE.md", "CONTRIBUTING.md",
  "LICENSE", "NOTICES.md", "SECURITY.md", "CHANGELOG.md", "MIGRATION.md", "guides/README.md", ".github/CODEOWNERS"]) {
  if (!files.has(doc)) errors.push("Missing " + doc);
}
for (const file of files) {
  if (/(^|\/)(content|dist|\.local|node_modules)\//.test(file) ||
      /\.(wasm|zip|bin|surface|html)$/i.test(file)) errors.push("Generated input or output in Git: " + file);
  if (/\.(js|mjs)$/.test(file)) execFileSync(process.execPath, ["--check", file]);
  // A translated guide links what the English does, which the guides' own rules hold it to (src/library.ts).
  if (!file.endsWith(".md") || /^guides\/(?!en\/)[a-z]+\//.test(file)) continue;
  const text = readFileSync(file, "utf8");
  if ((file === "README.md" || file === "CONTRIBUTING.md") && !text.includes("](" + conduct + ")")) {
    errors.push(file + " must link to the Tonewright code of conduct");
  }
  for (const [, href] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = href.split("#")[0];
    if (!target || /^(https?:|mailto:)/.test(target)) continue;
    if (!paths.has(posix.join(posix.dirname(file), target))) errors.push(file + " links to missing " + href);
  }
}
if (errors.length) throw Error(errors.join("\n"));
console.log(`Checked ${files.size} tracked paths and local documentation links.`);
