import { copyFile, cp, lstat, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { render, type Content } from "./src/render.ts";
import { SITE, sitemap } from "./src/site.ts";

const [input = "content", destination = "dist", tactile] = process.argv.slice(2);
const out = resolve(destination);
const data: Content = JSON.parse(await readFile(join(input, "content.json"), "utf8"));
const pages = render(data, Boolean(tactile));
const domain = (await readFile(new URL("./CNAME", import.meta.url), "utf8")).trim();
if (domain !== data.stamp.domain) throw Error("CNAME mismatch");

async function regular(path: string) {
  if (!(await lstat(path)).isFile()) throw Error("Expected a regular file at " + path);
  return path;
}

const files = new Map<string, string>();
for (const name of data.images) files.set("images/" + name, await regular(join(input, "images", name)));
if (tactile) {
  const lab = await regular(join(tactile, "index.html"));
  const body = await readFile(lab, "utf8");
  if (!body.includes("Interactive fitted stockings") || !body.includes("--lm-accent:") ||
      !body.includes("const fitted=") || !body.includes('"packed": true') || !body.includes('"external": true'))
    throw Error("Expected the web build of the fitted Knit Studio");
  const names = ["index.html", "stockings.png", ...[0,1,2].flatMap(i => [`knit-${i}.webp`, `yarn-${i}.webp`])];
  for (const name of names) files.set("demos/tactile/" + name, await regular(join(tactile, name)));
}

// Only write into a fresh output directory. Never merge a new build with older demo files.
if (process.argv.length === 2 && out === join(import.meta.dirname, "dist")) {
  const managed = await readFile(join(out, ".nojekyll"), "utf8").catch(() => null);
  if (managed === "" && (await lstat(out)).isDirectory()) await rm(out, { recursive: true });
}
await mkdir(out, { recursive: true });
if ((await readdir(out)).length) throw Error("Choose an empty output directory: " + out);
for (const entry of await readdir(SITE)) await cp(join(SITE, entry), join(out, entry), { recursive: true });
for (const [file, path] of files) {
  const target = join(out, file);
  await mkdir(join(target, ".."), { recursive: true });
  await copyFile(path, target);
}
for (const [file, html] of pages) await writeFile(join(out, file), html);
await writeFile(join(out, "sitemap.xml"), sitemap([...pages.keys()], data.stamp));
await writeFile(join(out, "CNAME"), domain + "\n");
await writeFile(join(out, ".nojekyll"), "");
console.log(`${pages.size} pages in ${out}`);
