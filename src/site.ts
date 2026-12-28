import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { DISCORD, GITHUB, HEART, icon } from "./icons.ts";
import { page } from "./guides.ts";
import { ENGLISH, type Language, LANGUAGES } from "./languages.ts";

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
  /** The guides each other language has, by its folder; the build adds them to what the snapshot says. */
  guides?: Record<string, string[]>;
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

/** The projects' page. */
export const PROJECTS_PAGE = "projects.html";

/** What's new's page. */
export const NEWS_PAGE = "whats-new.html";

/** The page GitHub Pages answers an address it does not hold with. */
export const NOT_FOUND = "404.html";

/** The page the site's terms are on. */
export const TERMS_PAGE = "terms.html";

/** The page the third-party licences are on. */
export const LICENCES_PAGE = "licences.html";

/** The pages in every language; a guide is in those it is translated to, and the guides' index in those with one. */
export const EVERYWHERE = ["index.html", PROJECTS_PAGE, NEWS_PAGE, TERMS_PAGE, LICENCES_PAGE];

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

/** The way from a page in `l` to the site's root, where the files every language shares are. */
export const root = (l: Language): string => (l.folder ? "../" : "");

/** The mark of a link in `l`'s pages to a page there is only in English: its attribute and what follows its text. */
export const english = (l: Language) => (l === ENGLISH ? { attr: "", mark: "" } : { attr: ' hreflang="en"', mark: ` <small class="en" title="${escape(l.words.site.english)}">EN</small>` });

/** The guides `l` has of its own, which English's are not among. */
const translated = (s: Stamp, l: Language): string[] => s.guides?.[l.folder] ?? [];

/** Whether the site has `file` in `l`. */
export function inLanguage(file: string, l: Language, s: Stamp): boolean {
  if (EVERYWHERE.includes(file)) return true;
  if (l === ENGLISH) return file !== NOT_FOUND;
  return file === GUIDES_PAGE ? translated(s, l).length > 0 : translated(s, l).some((name) => page(name) === file);
}

/** A link in `l`'s pages to a guide's page or the guides' index: its address, and the mark of one there is only in
 * English. */
export function toGuides(file: string, l: Language, s: Stamp): { href: string; attr: string; mark: string } {
  return inLanguage(file, l, s) ? { href: file, attr: "", mark: "" } : { href: root(l) + file, ...english(l) };
}

/** A page's address on the site, `file` its path from the root: a folder's front page by the folder. */
const address = (base: string, file: string): string => base + file.replace(/(^|\/)index\.html$/, "$1");

/** One page of the site: its file, its title and description, the class its body is styled by, the stylesheets and
 * scripts it adds to the site's own, the bar's link it is under, and its language where it is not English. */
export interface Sheet {
  file: string;
  title: string;
  description: string;
  body: string;
  styles?: string[];
  scripts?: string[];
  at?: "guides" | "news" | "projects";
  language?: Language;
}

/** The menu of languages: each to this page in it, or to its front page where it does not have it. */
function languages(p: Sheet, l: Language, to: string, s: Stamp): string {
  const w = l.words.site;
  const links = LANGUAGES.map((x) => {
    const file = inLanguage(p.file, x, s) ? p.file : "index.html";
    return `<a href="${to}${x.folder}${file}" lang="${x.tag}" hreflang="${x.tag}"${x === l ? ' aria-current="true"' : ""}>${x.name}</a>`;
  }).join("");
  return `<details class="langs"><summary aria-label="${w.language}: ${l.name}" title="${w.language}">${icon("globe")}</summary><nav aria-label="${w.language}">${links}</nav></details>`;
}

/** `content` as the main of a whole page: the head, the bar, and the footer stamped with the newest releases. */
export function shell(p: Sheet, s: Stamp, content: string): string {
  const l = p.language ?? ENGLISH;
  const w = l.words.site;
  const releases = `https://github.com/${s.repo}/releases`;
  const base = siteAddress(s);
  const missing = p.file === NOT_FOUND;
  const r = missing ? base : root(l);
  const home = missing ? base : "";
  const guides = toGuides(GUIDES_PAGE, l, s);
  const current = (here: Sheet["at"]) => (here && here === p.at ? ' aria-current="page"' : "");
  const versions = [s.timbre && `Timbre ${s.timbre}`, s.runtime && `Overtone ${s.runtime}`, s.mcp && `${l.words.news.mcp} ${s.mcp}`].filter(Boolean).join(" · ");
  const brand = `<a class="brand" href="${home}index.html"><img src="${r}mark.svg" alt="" width="28" height="28"><span>Overtone</span></a>`;
  const styles = ["lumen.css", "style.css", ...(p.styles ?? [])].map((f) => `<link rel="stylesheet" href="${r}${stamped(f)}">`).join("\n");
  const scripts = ["site.js", ...(p.scripts ?? [])].map((f) => `<script src="${r}${stamped(f)}" defer></script>`).join("\n");
  const canonical = missing ? "" : `<link rel="canonical" href="${address(base, l.folder + p.file)}">\n`;
  const spoken = missing ? [] : LANGUAGES.filter((x) => inLanguage(p.file, x, s));
  const alternates = spoken.length > 1 ? [...spoken.map((x) => [x.tag, x.folder]), ["x-default", ""]].map(([tag, folder]) => `<link rel="alternate" hreflang="${tag}" href="${address(base, folder + p.file)}">\n`).join("") : "";
  return `<!doctype html>
<html lang="${l.tag}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(p.title)}</title>
<meta name="description" content="${escape(p.description)}">
<meta name="theme-color" content="${theme}">
${canonical}${alternates}<meta property="og:type" content="website">
<meta property="og:site_name" content="Overtone">
<meta property="og:title" content="${escape(p.title)}">
<meta property="og:description" content="${escape(p.description)}">
<meta property="og:image" content="${base}${PREVIEW}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escape(w.preview)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}mark.svg" type="image/svg+xml">
${styles}
<script>document.documentElement.classList.add("js");</script>
${scripts}
</head>
<body class="${p.body}">
<a class="skip" href="#main">${w.skip}</a>
<header class="nav"><div class="wrap">
  ${brand}
  <nav class="links" aria-label="${w.nav}"><a href="${missing ? base : ""}${guides.href}"${guides.attr}${current("guides")}>${w.guides}${guides.mark}</a><a href="${home}${NEWS_PAGE}"${current("news")}>${w.news}</a><a href="${home}${PROJECTS_PAGE}"${current("projects")}>${w.projects}</a><a class="github" href="https://github.com/tonewright" aria-label="${w.onGitHub}" title="GitHub">${GITHUB}</a><a class="discord" href="${escape(s.discord)}" aria-label="Discord" title="Discord">${DISCORD}</a><a class="support" href="${escape(s.kofi)}" aria-label="${w.support}" title="${w.support}"><img src="${r}ko-fi.png" alt="" width="24" height="19"><span>Ko-fi</span></a></nav>
  ${languages(p, l, r, s)}
  <a class="btn btn--gold btn--small" href="${download(s)}">${icon("download")}${w.download}</a>
</div></header>
<main id="main">
${content}
</main>
<footer class="foot">
  <div class="wrap foot__top">
    <div class="foot__brand">
      ${brand}
      <p>${w.says}</p>
    </div>
    <nav aria-label="${w.getIt}"><p>${w.getIt}</p><a href="${download(s)}">${w.download}</a><a href="${home}${NEWS_PAGE}">${w.news}</a><a href="${releases}">${w.releases}</a><a href="${home}${PROJECTS_PAGE}">${w.openSource}</a><a href="https://github.com/tonewright">GitHub</a></nav>
    <nav aria-label="${w.help}"><p>${w.help}</p><a href="${missing ? base : ""}${guides.href}"${guides.attr}>${w.guides}${guides.mark}</a><a href="${issues(s)}">${w.report}</a><a href="${escape(s.discord)}">Discord</a><a href="${escape(s.kofi)}">${w.support}</a></nav>
    <nav aria-label="${w.legal}"><p>${w.legal}</p><a href="${home}${TERMS_PAGE}">${w.terms}</a><a href="${home}${LICENCES_PAGE}">${w.licences}</a></nav>
  </div>
  <div class="wrap foot__base">
    <span>${w.beta}${versions ? ` · ${escape(versions)}` : ""}</span>
    <span>${w.disclaimer}</span>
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

/** The page an address the site does not hold is answered with, its links good from any depth. The site answers with one
 * file whatever the language of the address, so it says so in each. */
export function notFoundPage(s: Stamp): string {
  const site = siteAddress(s);
  const w = ENGLISH.words.missing;
  const others = LANGUAGES.filter((l) => l !== ENGLISH).map((l) => `<li lang="${l.tag}">${l.words.missing.description} <a class="link" href="${site}${l.folder}">${l.words.missing.front}</a></li>`).join("");
  const main = `${heading("404", w.title, w.says(site + GUIDES_PAGE, site))}
  <ul class="elsewhere wrap">${others}</ul>`;
  return shell({ body: "legal", file: NOT_FOUND, title: `${w.title} · Overtone`, description: w.description }, s, main);
}

/** The site's pages for search engines, as `sitemap.xml`: every page but the not-found one, at the site's address. */
export function sitemap(files: string[], at: Served): string {
  const base = siteAddress(at);
  const urls = files.filter((f) => f.endsWith(".html") && f !== NOT_FOUND).map((f) => `  <url><loc>${address(base, f)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

/** A single quiet invitation after the task, with no widget or third-party requests. */
export function support(s: Stamp, label: string, title: string, detail: string, button: string) {
  return `<aside class="patron" aria-label="${label}">
    <span class="patron__heart">${HEART}</span>
    <div><strong>${title}</strong><p>${detail}</p></div>
    <a class="btn btn--small" href="${escape(s.kofi)}">${button} ${icon("external")}</a>
  </aside>`;
}
