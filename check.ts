import { readFile, readdir, stat } from "node:fs/promises";
import { join, resolve, sep } from "node:path";
import { unsaid } from "./src/unsaid.ts";

const out = resolve(process.argv[2] ?? "dist");
const files = await readdir(out, { recursive: true });
const html = files.filter(path => path.endsWith(".html"));
const errors = new Set<string>();
for (const required of ["index.html", "guides.html", "404.html", "projects.html", "whats-new.html", "terms.html", "licences.html", "CNAME", "sitemap.xml"]) {
  if (!files.includes(required)) errors.add("Missing " + required);
}
for (const file of html) {
  const text = await readFile(join(out, file), "utf8");
  const visible = text.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ");
  const shown = visible.replace(/<[^>]*?\balt="([^"]*)"[^>]*>/g, " $1 ").replace(/<[^>]*>/g, " ");
  const word = unsaid(shown);
  if (word && file !== "licences.html") errors.add(file + " contains " + word);
  if (text.includes("const fitted=") && file.split(sep).join("/") !== "demos/tactile/index.html")
    errors.add("Unexpected fitted demo in " + file);
  const address = new URL(file.replaceAll("\\", "/"), "https://tonewright.dev/");
  for (const [, target] of visible.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(target, address);
    if (url.origin !== address.origin) continue;
    const path = resolve(out, "." + decodeURIComponent(url.pathname));
    if ((path !== out && !path.startsWith(out + sep)) || !(await stat(path).catch(() => null)))
      errors.add(file + " links to missing " + target);
  }
}
if (errors.size) throw Error([...errors].join("\n"));
console.log(`Checked ${html.length} pages and their local links.`);
