import { anchored, type Guide, page } from "./guides.ts";
import { type Glyph, icon } from "./icons.ts";
import { escape, GUIDES_PAGE, inline, issues, PROJECTS_PAGE, shell, support, type Stamp } from "./site.ts";

const topics: [string, string, Glyph, string[]][] = [
  ["start", "Getting started", "book", ["GETTING-STARTED", "FROM-WWMI", "MAC-AND-LINUX"]],
  ["play", "Playing with mods", "play", ["PLAY", "ADD-MODS", "OUTFITS", "FACES", "BODY"]],
  ["create", "Creating mods", "cube", ["CREATE-A-MOD", "EDIT-IN-BLENDER", "MOVE-A-PIECE", "PAINT-WEIGHTS", "COPY-FOR-WWMI"]],
  ["paint", "Painting & materials", "brush", ["PAINT", "SEE-THROUGH", "FINISHES", "SHADERS"]],
  ["controls", "Controls & descriptions", "file", ["WRITE-A-DESCRIPTION", "LAY-OUT-CONTROLS", "TRANSLATE-NAMES", "DESCRIPTION"]],
  ["rigs", "Characters & rigs", "loadout", ["FORMS", "BONES", "SKELETON"]],
  ["ai", "AI tools", "chat", ["AI-APPS", "AI-APP-TOOLS"]],
  ["help", "Troubleshooting", "wrench", ["TROUBLESHOOT"]],
];

const tasks: [string, Glyph, string][] = [
  ["ADD-MODS", "plus", "Add your mods"], ["OUTFITS", "loadout", "Mix outfits"],
  ["EDIT-IN-BLENDER", "cube", "Edit in Blender"], ["PAINT", "brush", "Paint textures"],
  ["BONES", "file", "Find bone names"], ["TROUBLESHOOT", "wrench", "Fix a mod"],
];

const FIGURES: Record<string, [string, string]> = {
  "GETTING-STARTED": ["shots/library", "Timbre's Library"],
  PAINT: ["shots/paint", "Paint in Timbre, on Shorekeeper – Faerie Court by Ceeji"],
};

const NUMBER = String.raw`(\d+)\.\s+`;
const kind = (g: Guide) => escape(g.kind.charAt(0).toUpperCase() + g.kind.slice(1));

/** Keep navigation stable across exports and include new guides before they have a topic. */
export function shelve(guides: Guide[]) {
  const remaining = new Map(guides.map(g => [g.name, g]));
  const shelves = topics.map(([id, title, glyph, names]) => ({
    id, title, glyph,
    guides: names.flatMap(name => {
      const guide = remaining.get(name);
      remaining.delete(name);
      return guide ? [guide] : [];
    }),
  })).filter(group => group.guides.length);
  if (remaining.size) shelves.push({ id: "more", title: "More guides", glyph: "book", guides: [...remaining.values()] });
  return shelves;
}

function search(article = false) {
  return `<form role="search" class="q" action="${GUIDES_PAGE}">
    ${icon("search")}<input type="search" name="q" id="query" aria-label="Search guides" placeholder="${article ? "Search all guides" : "Search guides, tasks and topics"}">
    <kbd aria-hidden="true">/</kbd></form>`;
}

export function guidesPage(guides: Guide[], s: Stamp): string {
  const groups = shelve(guides);
  const known = new Set(guides.map(g => g.name));
  const buttons = groups.map(({id, glyph, title, guides}) =>
    `<button data-group="${id}" data-title="${escape(title)}">${icon(glyph)}${escape(title)}<span>${guides.length}</span></button>`).join("");
  const shortcuts = tasks.filter(([name]) => known.has(name)).map(([name, glyph, title]) =>
    `<a href="${page(name)}">${icon(glyph)}${title}${icon("arrow")}</a>`).join("");
  const starter = known.has("GETTING-STARTED") ? `<a href="getting-started.html" class="starter">
    <div><p class="kicker">New to Timbre?</p><h2>Start here</h2><p>Install Timbre, add your first mod and see it in game.</p>
    <span>Getting started ${icon("arrow")}</span></div><img src="shots/library-1120.webp" width="1120" height="583" alt="The mod library"></a>` : "";
  const entries = groups.map(group => group.guides.map(g => {
    const href = page(g.name);
    const sections = anchored(g.html).contents.filter(c => c.id).map(c =>
      `<a hidden class="deep" href="${href}#${c.id}">${c.text.replaceAll("<", "&lt;")}</a>`).join("");
    return `<article data-topic="${group.id}"><a class="res" href="${href}"><b>${escape(g.title)}</b><span>${escape(group.title)}</span></a>
      <p>${inline(g.summary)}</p>${sections}</article>`;
  }).join("")).join("\n");
  const main = `<div class="library">
    <nav class="navtopics" aria-label="Guide topics"><div class="kicker">Browse guides</div>
      <button data-group="" data-title="All guides" aria-current="true">${icon("book")}All guides<span>${guides.length}</span></button>
      ${buttons}<p class="kicker">More from Tonewright</p><a href="${PROJECTS_PAGE}">${icon("external")}Open source projects</a>
    </nav>
    <div class="shelf"><div class="libraryTitle"><h1>Guides</h1>${search()}</div>
      <div class="overview">${starter}${shortcuts ? `<h2>Common tasks</h2><div class="tasks">${shortcuts}</div>` : ""}</div>
      <section class="results"><h2 aria-live="polite" aria-atomic="true"><span>All guides</span> <small>${guides.length}</small></h2>
      <p id="none" hidden>No matches. Try fewer words or <button type="button" class="link">clear filters</button>.</p>
      ${entries}</section>
      <p class="help">Still stuck? <a class="link" href="${escape(s.discord)}">Ask on Discord</a> or <a class="link" href="${issues(s)}">report a problem</a>.</p>
    </div>
  </div>`;
  return shell({ body: "guides", styles: ["guides.css"], scripts: ["guides.js"], file: GUIDES_PAGE, title: "Guides · Tonewright", description: "Guides to Overtone and Timbre, one task each.", at: "guides" }, s, main);
}

/** One guide's page: the guides beside it by group, its rendered body with each numbered section's number set apart,
 * its picture where it has one, and its own contents. */
export function guidePage(g: Guide, html: string, contents: { id: string; text: string }[], guides: Guide[], s: Stamp): string {
  const shelves = shelve(guides);
  const order = shelves.flatMap(x => x.guides);
  const at = order.findIndex((x) => x.name === g.name);
  const group = shelves.find((x) => x.guides.some((y) => y.name === g.name))!.title;
  const link = (x: Guide) => `<a href="${page(x.name)}"${x.name === g.name ? ' aria-current="page"' : ""}>${escape(x.title)}</a>`;
  const side = shelves.map(x => `<details${x.title === group ? " open" : ""}>
    <summary>${icon(x.glyph)}${escape(x.title)}</summary>${x.guides.map(link).join("")}</details>`).join("");
  const toc = contents.filter((c) => !c.text.startsWith("For ")).map((c) => `<a href="#${c.id}">${escape(c.text.replace(new RegExp(`^${NUMBER}`), ""))}</a>`).join("");
  const before = at > 0 ? `<a class="card earlier" href="${page(order[at - 1].name)}"><small>${icon("arrow")}Previous</small><strong>${escape(order[at - 1].title)}</strong></a>` : "<span></span>";
  const after = at < order.length - 1 ? `<a class="card later" href="${page(order[at + 1].name)}"><small>Next${icon("arrow")}</small><strong>${escape(order[at + 1].title)}</strong></a>` : "";
  const versions = [s.timbre && `Timbre ${s.timbre}`, s.runtime && `Overtone ${s.runtime}`];
  const minutes = Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 220));
  const figure = FIGURES[g.name] ? `<figure class="figure rise"><img src="${FIGURES[g.name][0]}.webp" srcset="${FIGURES[g.name][0]}-1120.webp 1120w, ${FIGURES[g.name][0]}.webp 2400w" sizes="(min-width: 860px) 720px, 100vw" alt="" width="2400" height="1250"><figcaption>${FIGURES[g.name][1]}</figcaption></figure>` : "";
  const numbered = html
    .replace(new RegExp(`(<h2[^>]*>(?:<a class="anchor"[^>]*>#</a>)?)${NUMBER}`, "g"), '$1<span class="n">$2</span>')
    .replace(/<ol start="(\d+)"/g, (ol, start: string) => `${ol} style="counter-reset: step ${+start - 1}"`);
  const main = `  <div class="doc">
    <nav class="librarynav" aria-label="Guides">
      ${search(true)}<a class="return" href="${GUIDES_PAGE}">← &nbsp; All guides</a>${side}
    </nav>
    <article class="article">
      <details class="picker"><summary><span>Guides · <b>${escape(g.title)}</b></span>${icon("arrow")}</summary><a class="link" href="${GUIDES_PAGE}">Search all guides</a>${order.map(link).join("")}</details>
      <p class="crumbs rise"><a href="${GUIDES_PAGE}">Guides</a><span>/</span><span>${escape(group)}</span></p>
      <h1 class="rise" style="--i:1">${escape(g.title)}</h1>
      ${g.summary ? `<p class="lead rise" style="--i:2">${inline(g.summary)}</p>` : ""}
      <p class="meta rise" style="--i:3"><span class="kind">${kind(g)}</span><span>${minutes} min read</span>${versions.some(Boolean) ? `<span>${escape(versions.filter(Boolean).join(" · "))}</span>` : ""}</p>
      ${figure}
      <div class="prose">${numbered}</div>
      ${versions.some(Boolean) ? `<p class="applies">Applies to ${escape(versions.filter(Boolean).join(" and "))}.</p>` : ""}
      <nav class="pager" aria-label="More guides">${before}${after}</nav>
      ${support(s, "Support Tonewright", "Was this guide useful?", "Help us keep the guides up to date.", "Support on Ko-fi")}
    </article>
    <nav class="toc" aria-label="On this page"><p class="title">On this page</p>${toc}<a class="report" href="${issues(s)}">${icon("chat")}Something wrong here? Tell us</a></nav>
  </div>`;
  return shell({ body: "reading", styles: ["guides.css"], scripts: ["guides.js"], file: page(g.name), title: `${g.title} · Tonewright`, description: g.summary, at: "guides" }, s, main);
}
