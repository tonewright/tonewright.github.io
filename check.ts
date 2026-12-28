import { readFile, readdir, stat } from "node:fs/promises";
import { join, resolve, sep } from "node:path";
import { LANGUAGES } from "./src/languages.ts";
import { EVERYWHERE } from "./src/site.ts";
import { unsaid } from "./src/unsaid.ts";

const out = resolve(process.argv[2] ?? "dist");
const files = await readdir(out, { recursive: true });
const html = files.filter(path => path.endsWith(".html"));
const errors = new Set<string>();
const site = `https://${(await readFile(join(import.meta.dirname, "CNAME"), "utf8")).trim()}/`;
for (const required of ["guides.html", "404.html", "CNAME", "sitemap.xml", ...LANGUAGES.flatMap(l => EVERYWHERE.map(file => l.folder + file))]) {
  if (!files.some(file => file.replaceAll("\\", "/") === required)) errors.add("Missing " + required);
}
for (const file of html) {
  const text = await readFile(join(out, file), "utf8");
  const visible = text.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ");
  const shown = visible.replace(/<[^>]*?\balt="([^"]*)"[^>]*>/g, " $1 ").replace(/<[^>]*>/g, " ");
  const word = unsaid(shown);
  if (word && !file.endsWith("licences.html")) errors.add(file + " contains " + word);
  if (text.includes("const fitted=") && file.split(sep).join("/") !== "demos/tactile/index.html")
    errors.add("Unexpected fitted demo in " + file);
  const address = new URL(file.replaceAll("\\", "/"), site);
  const canonical = text.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical && !canonical.startsWith(site)) errors.add(file + " names another address " + canonical);
  const targets = [
    ...[...visible.matchAll(/\s(?:href|src|data-src)="([^"]+)"/g)].map(m => m[1]),
    ...[...visible.matchAll(/\s(?:data-)?srcset="([^"]+)"/g)].flatMap(m => m[1].split(",").map(one => one.trim().split(/\s+/)[0])),
    ...[...visible.matchAll(/\sdata-path="([^"]+)"/g)].map(m => m[1] + "00.webp"),
  ];
  for (const target of targets) {
    const url = new URL(target, address);
    if (url.origin !== address.origin) continue;
    const path = resolve(out, "." + decodeURIComponent(url.pathname));
    if ((path !== out && !path.startsWith(out + sep)) || !(await stat(path).catch(() => null)))
      errors.add(file + " links to missing " + target);
  }
}
if (errors.size) throw Error([...errors].join("\n"));
console.log(`Checked ${html.length} pages and their local links.`);
