import { copyFile, cp, lstat, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { LANGUAGES } from "./src/languages.ts";
import { termsTranslated } from "./src/legal.ts";
import { file as written, GUIDES, outdated, rendered, sources } from "./src/library.ts";
import { github } from "./src/markdown.ts";
import { render, type Content } from "./src/render.ts";
import { finishAnkles } from "./tools/studio/trim.mjs";
import { SITE, sitemap } from "./src/site.ts";

const [input = "content", destination = "dist", tactile] = process.argv.slice(2);
const mobile = process.argv[5] === "--mobile";
const out = resolve(destination);
const data: Content = JSON.parse(await readFile(join(input, "content.json"), "utf8"));
const { guides, pictures, wrong } = await sources();
if (wrong.length) throw Error(wrong.map(w => `${w.file} ${w.says}`).join("\n"));
// The site owns its address: a snapshot exported before the domain moved still names the old one.
const domain = (await readFile(new URL("./CNAME", import.meta.url), "utf8")).trim();
data.stamp.domain = domain;
const pages = render(data, await rendered(guides, github), Boolean(tactile));

async function regular(path: string) {
  if (!(await lstat(path)).isFile()) throw Error("Expected a regular file at " + path);
  return path;
}

// Keep the distributed lab unchanged outside the site. Its header gets a return link here.
function studioPage(html: string) {
  if (!html.includes("<header>") || !html.includes("</style>")) throw Error("Unexpected studio template");
  if (mobile) {
    // Bind only after the specimen script has initialized and before material loading.
    const marker = "<script>const binary=";
    if (!html.includes(marker)) throw Error("Missing studio entry point");
    html = html.replace(marker, `<script>
      if ((matchMedia("(pointer: coarse) and (max-width: 1024px)").matches || navigator.connection?.saveData)
          && new URLSearchParams(location.search).get("quality") !== "full") {
        bundle.fabrics[0].maps = ["yarn-small.webp", "knit-small.webp"];
      }
    </script>` + marker);
  }
  return finishAnkles(html).replace("<header>", '<header><a class="back" href="../../projects.html" aria-label="Back to projects">← Projects</a>')
    .replace("</style>", `
    header .back { color:var(--lm-fg-muted); text-decoration:none; font-size:14px; padding-block:12px }
    header .back:hover, header .back:focus-visible { color:var(--lm-accent) }
    @media(max-width:540px){header{gap:12px;padding:0 12px}header b{font-size:21px;gap:4px}header b svg{width:24px}header .back, #state{font-size:12px}}
    @media(max-width:360px){header b svg{display:none}}
    </style>`);
}

const files = new Map<string, string>();
for (const name of pictures) files.set("images/" + name, await regular(join(GUIDES, "images", name)));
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
  if (file === "demos/tactile/index.html") await writeFile(target, studioPage(await readFile(path, "utf8")));
  else await copyFile(path, target);
}
if (tactile && mobile) {
  const { compact } = await import("./tools/studio/compact.mjs");
  await compact(tactile, join(out, "demos/tactile"));
}
for (const l of LANGUAGES) await mkdir(join(out, l.folder), { recursive: true });
for (const [file, html] of pages) await writeFile(join(out, file), html);
if (!termsTranslated(data.terms))
  console.log("::warning::The terms changed after they were translated. Every language shows them in English until src/words has the new ones.");
for (const { guide, digest } of outdated(guides))
  console.log(`::warning file=${written(guide)}::${written(guide)} translates an English guide that has changed since. Once it says the same again, put \`from: ${digest}\` at its head.`);
await writeFile(join(out, "sitemap.xml"), sitemap([...pages.keys()], data.stamp));
await writeFile(join(out, "CNAME"), domain + "\n");
await writeFile(join(out, ".nojekyll"), "");
console.log(`${pages.size} pages in ${out}`);
