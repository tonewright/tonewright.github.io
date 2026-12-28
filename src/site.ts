import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { DISCORD, GITHUB, HEART, icon } from "./icons.ts";

/** The folder the site's stylesheets, scripts, fonts and pictures are kept in. */
export const SITE = join(import.meta.dirname, "../assets");

const theme = readFileSync(join(SITE, "lumen.css"), "utf8").match(/--lm-bg: (#[0-9a-f]+);/)![1];
const versioned = new Map<string, string>();
const stamped = (file: string) => {
  if (!versioned.has(file)) versioned.set(file, `${file}?v=${createHash("sha256").update(readFileSync(join(SITE, file))).digest("hex").slice(0, 10)}`);
  return versioned.get(file)!;
};

/** What the site says of the releases it describes: each product's newest version, the Timbre setup's address, the
 * releases repository, the repository whose GitHub Pages serve the site, the domain it is served at, if any, the
 * Discord server's invite and the page players support the work on. */
export interface Stamp {
  repo: string;
  site: string;
  domain: string | null;
  discord: string;
  kofi: string;
  timbre: string | null;
  runtime: string | null;
  mcp: string | null;
  setup: string | null;
}

/** One release's notes as the site shows them: its product, its name, its version, its page on GitHub, and its body
 * as HTML. */
export interface Released {
  product: "timbre" | "runtime" | "mcp";
  title: string;
  version: string;
  page: string;
  html: string;
}

/** The guides' index page. */
export const GUIDES_PAGE = "guides.html";

/** What's new's page. */
export const NEWS_PAGE = "whats-new.html";

/** The page GitHub Pages answers an address it does not hold with. */
export const NOT_FOUND = "404.html";

/** The page the site's terms are on. */
export const TERMS_PAGE = "terms.html";

/** The page the third-party licences are on. */
export const LICENCES_PAGE = "licences.html";

/** The picture a link to the site previews with. */
export const PREVIEW = "preview.jpg";

/** `s` safe as HTML text and as an attribute's value. */
export const escape = (s: string): string => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** `s` as HTML text, its backticked spans as code. */
export const inline = (s: string): string => escape(s).replace(/`([^`]+)`/g, "<code>$1</code>");

/** Where a player downloads from: the Timbre setup, else the releases. */
export const download = (s: Stamp): string => s.setup ?? `https://github.com/${s.repo}/releases`;

/** Where a player reports a problem. */
export const issues = (s: Stamp): string => `https://github.com/${s.repo}/issues`;

/** Where the site is: the repository whose GitHub Pages serve it, and the domain they serve it at, if any. */
export type Served = Pick<Stamp, "site" | "domain">;

/** The site's address: its domain's root where it has one, else its repository's GitHub Pages address. */
export function siteAddress(at: Served): string {
  if (at.domain) return `https://${at.domain}/`;
  const [owner, name] = at.site.toLowerCase().split("/");
  return name === `${owner}.github.io` ? `https://${name}/` : `https://${owner}.github.io/${at.site.split("/")[1]}/`;
}

/** One page of the site: its file, its title and description, the class its body is styled by, the stylesheets and
 * scripts it adds to the site's own, and the bar's link it is under. */
export interface Sheet {
  file: string;
  title: string;
  description: string;
  body: string;
  styles?: string[];
  scripts?: string[];
  at?: "guides" | "news" | "projects";
}

/** `content` as the main of a whole page: the head, the bar, and the footer stamped with the newest releases. */
export function shell(p: Sheet, s: Stamp, content: string): string {
  const releases = `https://github.com/${s.repo}/releases`;
  const base = siteAddress(s);
  const r = p.file === NOT_FOUND ? base : "";
  const current = (here: Sheet["at"]) => (here && here === p.at ? ' aria-current="page"' : "");
  const versions = [s.timbre && `Timbre ${s.timbre}`, s.runtime && `Overtone ${s.runtime}`, s.mcp && `MCP server ${s.mcp}`].filter(Boolean).join(" · ");
  const brand = `<a class="brand" href="${r}index.html"><img src="${r}mark.svg" alt="" width="28" height="28"><span>Tonewright</span></a>`;
  const styles = ["lumen.css", "style.css", ...(p.styles ?? [])].map((f) => `<link rel="stylesheet" href="${r}${stamped(f)}">`).join("\n");
  const scripts = ["site.js", ...(p.scripts ?? [])].map((f) => `<script src="${r}${stamped(f)}" defer></script>`).join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(p.title)}</title>
<meta name="description" content="${escape(p.description)}">
<meta name="theme-color" content="${theme}">
${p.file === NOT_FOUND ? "" : `<link rel="canonical" href="${base}${p.file === "index.html" ? "" : p.file}">\n`}<meta property="og:type" content="website">
<meta property="og:site_name" content="Tonewright">
<meta property="og:title" content="${escape(p.title)}">
<meta property="og:description" content="${escape(p.description)}">
<meta property="og:image" content="${base}${PREVIEW}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Timbre showing a mod on its character under the words: Every mod you own, on the right character.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}mark.svg" type="image/svg+xml">
${styles}
<script>document.documentElement.classList.add("js");</script>
${scripts}
</head>
<body class="${p.body}">
<a class="skip" href="#main">Skip to content</a>
<header class="nav"><div class="wrap">
  ${brand}
  <nav class="links" aria-label="Site"><a href="${r}${GUIDES_PAGE}"${current("guides")}>Guides</a><a href="${r}${NEWS_PAGE}"${current("news")}>What's new</a><a href="${r}projects.html"${current("projects")}>Projects</a><a class="github" href="https://github.com/tonewright" aria-label="Tonewright on GitHub" title="GitHub">${GITHUB}</a><a class="discord" href="${escape(s.discord)}" aria-label="Discord" title="Discord">${DISCORD}</a><a class="support" href="${escape(s.kofi)}" aria-label="Support on Ko-fi" title="Support on Ko-fi"><img src="${r}ko-fi.png" alt="" width="24" height="19"><span>Ko-fi</span></a></nav>
  <a class="btn btn--gold btn--small" href="${download(s)}">${icon("download")}Download</a>
</div></header>
<main id="main">
${content}
</main>
<footer class="foot">
  <div class="wrap foot__top">
    <div class="foot__brand">
      ${brand}
      <p>Overtone draws your mods in the game. Timbre keeps them on your desktop.</p>
    </div>
    <nav aria-label="Get it"><p>Get it</p><a href="${download(s)}">Download</a><a href="${r}${NEWS_PAGE}">What's new</a><a href="${releases}">All releases</a><a href="${r}projects.html">Open source</a><a href="https://github.com/tonewright">GitHub</a></nav>
    <nav aria-label="Help"><p>Help</p><a href="${r}${GUIDES_PAGE}">Guides</a><a href="${issues(s)}">Report a problem</a><a href="${escape(s.discord)}">Discord</a><a href="${escape(s.kofi)}">Support on Ko-fi</a></nav>
    <nav aria-label="Legal"><p>Legal</p><a href="${r}${TERMS_PAGE}">Terms</a><a href="${r}${LICENCES_PAGE}">Licences</a></nav>
  </div>
  <div class="wrap foot__base">
    <span>Beta${versions ? ` · ${escape(versions)}` : ""}</span>
    <span>No cookies, no tracking. Not affiliated with or endorsed by any game's developer or publisher. Game names, characters and art belong to their owners; mods to their authors.</span>
  </div>
</footer>
</body>
</html>
`;
}

/** A page's heading: its eyebrow, its title and the sentence under it, as HTML. */
export const heading = (eyebrow: string, title: string, says: string): string => `  <section class="page-head wrap">
    <p class="eyebrow eyebrow--gold">${eyebrow}</p>
    <h1>${title}</h1>
    <p>${says}</p>
  </section>`;

/** The page an address the site does not hold is answered with, its links good from any depth. */
export function notFoundPage(s: Stamp): string {
  const site = siteAddress(s);
  const main = heading("404", "Not here", `This page doesn't exist, or it moved. The <a class="link" href="${site}${GUIDES_PAGE}">guides</a> and the <a class="link" href="${site}">front page</a> are.`);
  return shell({ body: "legal", file: NOT_FOUND, title: "Not here · Tonewright", description: "This page doesn't exist." }, s, main);
}

/** The site's pages for search engines, as `sitemap.xml`: every page but the not-found one, at the site's address. */
export function sitemap(files: string[], at: Served): string {
  const base = siteAddress(at);
  const urls = files.filter((f) => f.endsWith(".html") && f !== NOT_FOUND).map((f) => `  <url><loc>${base}${f === "index.html" ? "" : f}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}


/** A single quiet invitation after the task, with no widget or third-party requests. */
export function support(s: Stamp, context: "guide" | "projects") {
  const title = context === "guide" ? "Was this guide useful?" : "Support open source at Tonewright";
  const detail = context === "guide" ? "Help us keep the guides up to date." : "Help us maintain these libraries and build more interactive demos.";
  return `<aside class="patron" aria-label="Support Tonewright">
    <span class="patron__heart">${HEART}</span>
    <div><strong>${title}</strong><p>${detail}</p></div>
    <a class="btn btn--small" href="${escape(s.kofi)}">Support on Ko-fi ${icon("external")}</a>
  </aside>`;
}
