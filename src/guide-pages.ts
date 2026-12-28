import { type Guide, page } from "./guides.ts";
import { type Glyph, icon } from "./icons.ts";
import { escape, GUIDES_PAGE, inline, issues, shell, support, type Stamp } from "./site.ts";

const GROUPS: { title: string; about: string; guides: Record<string, Glyph> }[] = [
  { title: "Start", about: "", guides: { "GETTING-STARTED": "book" } },
  { title: "Play with mods", about: "From your first mod to a whole library", guides: { "FROM-WWMI": "star", PLAY: "play", "ADD-MODS": "plus", OUTFITS: "loadout", FACES: "chat", BODY: "loadout", "AI-APPS": "chat", "AI-APP-TOOLS": "chat", "MAC-AND-LINUX": "mac" } },
  { title: "Make mods", about: "Dump, reshape, paint and describe", guides: { "CREATE-A-MOD": "cube", "EDIT-IN-BLENDER": "folder", "MOVE-A-PIECE": "folder", "PAINT-WEIGHTS": "folder", "COPY-FOR-WWMI": "folder", PAINT: "brush", "SEE-THROUGH": "brush", FINISHES: "brush", SHADERS: "brush", "WRITE-A-DESCRIPTION": "file", "LAY-OUT-CONTROLS": "file", "TRANSLATE-NAMES": "chat", DESCRIPTION: "file", FORMS: "loadout", BONES: "loadout", SKELETON: "loadout" } },
  { title: "When something's wrong", about: "By what you see", guides: { TROUBLESHOOT: "wrench" } },
];

const FIGURES: Record<string, [string, string]> = {
  "GETTING-STARTED": ["shots/library", "Timbre's Library"],
  PAINT: ["shots/paint", "Paint in Timbre, on Shorekeeper – Faerie Court by Ceeji"],
};

const NUMBER = String.raw`(\d+)\.\s+`;

interface Shelved {
  guide: Guide;
  glyph: Glyph;
}

interface Shelf {
  title: string;
  about: string;
  guides: Shelved[];
}

/** New guides stay reachable while editors choose their permanent section. */
export function shelve(guides: Guide[]): Shelf[] {
  const other: (typeof GROUPS)[number] = { title: "More guides", about: "", guides: {} };
  const shelves: Shelf[] = [];
  for (const guide of guides) {
    const group = GROUPS.find((s) => Object.hasOwn(s.guides, guide.name)) ?? other;
    let shelf = shelves.find((s) => s.title === group.title);
    if (!shelf) shelves.push((shelf = { title: group.title, about: group.about, guides: [] }));
    shelf.guides.push({ guide, glyph: group.guides[guide.name] ?? "book" });
  }
  return shelves;
}

const kind = (g: Guide) => g.kind.charAt(0).toUpperCase() + g.kind.slice(1);
const searched = (g: Guide) => escape(`${g.title} ${g.summary}`.toLowerCase());
const span = (n: number, i: number) => {
  if (n === 4) return 3;
  const left = n % 3;
  const last = i >= n - left;
  return !last ? 2 : left === 1 ? 6 : 3;
};

/** The guides' index: a search, the first guide to start from with its numbered sections, then each group's guides as
 * cards, and where to ask when none answers. */
export function guidesPage(guides: Guide[], s: Stamp): string {
  const [first, ...rest] = shelve(guides);
  const start = first?.guides[0]?.guide;
  const groups = first && first.guides.length > 1 ? [{ ...first, guides: first.guides.slice(1) }, ...rest] : rest;
  const steps = start ? start.steps.map((step) => `<li>${inline(step)}</li>`).join("") : "";
  const startCard = start
    ? `<a class="card start rise" href="${page(start.name)}" data-text="${searched(start)}">
      <div class="start__words">
        <p class="eyebrow eyebrow--gold">Start here</p>
        <h2>${escape(start.title)}</h2>
        <p>${inline(start.summary)}</p>
        ${steps ? `<ol>${steps}</ol>` : ""}
        <span class="go">Read the guide${icon("arrow")}</span>
      </div>
      <div class="start__pic"><img src="shots/library.webp" srcset="shots/library-1120.webp 1120w, shots/library.webp 2400w" sizes="(min-width: 860px) 960px, 150vw" alt="" fetchpriority="high"></div>
    </a>`
    : `<p class="quiet">No guides published yet.</p>`;
  const cards = (all: Shelved[]) => all.map(({ guide: g, glyph }, i) => `<a class="card guide rise" style="--i:${i};--span:${span(all.length, i)}" href="${page(g.name)}" data-text="${searched(g)}">${icon(glyph)}<h3>${escape(g.title)}</h3><p>${inline(g.summary)}</p><span class="kind">${kind(g)}</span></a>`).join("");
  const shelves = groups.map((g) => `<div class="group"><div class="group__head rise"><h2>${g.title}</h2><p>${g.about}</p></div><div class="grid">${cards(g.guides)}</div></div>`).join("\n    ");
  const main = `  <section class="page-head wrap">
    <p class="eyebrow eyebrow--gold rise">Guides</p>
    <h1 class="rise" style="--i:1">Learn Timbre and Overtone.</h1>
    <p class="rise" style="--i:2">One task each, written for players who have read nothing else.</p>
    <label class="field rise" style="--i:3">${icon("search")}<input id="q" type="search" placeholder="Search the guides" aria-label="Search the guides" autocomplete="off"><kbd>/</kbd></label>
  </section>
  <section class="wrap">
    ${startCard}
    ${shelves}
    <p class="none" id="none" hidden>No guide matches that. Try fewer words, or <a class="link" href="${escape(s.discord)}">ask on Discord</a>.</p>
    <div class="card help rise">
      <div><h2>Still stuck?</h2><p>Ask other players on Discord, or tell us what went wrong.</p></div>
      <div class="row"><a class="btn" href="${escape(s.discord)}">${icon("chat")}Ask on Discord</a><a class="btn btn--quiet" href="${issues(s)}">Report a problem${icon("external")}</a></div>
    </div>
  </section>`;
  return shell({ body: "guides", styles: ["guides.css"], file: GUIDES_PAGE, title: "Guides · Tonewright", description: "Guides to Overtone and Timbre, one task each.", at: "guides" }, s, main);
}

/** One guide's page: the guides beside it by group, its rendered body with each numbered section's number set apart,
 * its picture where it has one, and its own contents. */
export function guidePage(g: Guide, html: string, contents: { id: string; text: string }[], guides: Guide[], s: Stamp): string {
  const shelves = shelve(guides);
  const order = shelves.flatMap((x) => x.guides.map((y) => y.guide));
  const at = order.findIndex((x) => x.name === g.name);
  const group = shelves.find((x) => x.guides.some((y) => y.guide.name === g.name))!.title;
  const link = (x: Guide) => `<a href="${page(x.name)}"${x.name === g.name ? ' aria-current="page"' : ""}>${escape(x.title)}</a>`;
  const side = shelves.map((x) => `<p class="title">${x.title}</p>${x.guides.map((y) => link(y.guide)).join("")}`).join("");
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
    <nav class="side" aria-label="Guides">${side}</nav>
    <article class="article">
      <details class="picker"><summary><span>Guides · <b>${escape(g.title)}</b></span>${icon("arrow")}</summary>${order.map(link).join("")}</details>
      <p class="crumbs rise"><a href="${GUIDES_PAGE}">Guides</a><span>/</span><span>${group}</span></p>
      <h1 class="rise" style="--i:1">${escape(g.title)}</h1>
      ${g.summary ? `<p class="lead rise" style="--i:2">${inline(g.summary)}</p>` : ""}
      <p class="meta rise" style="--i:3"><span class="kind">${kind(g)}</span><span>${minutes} min read</span>${versions.some(Boolean) ? `<span>${escape(versions.filter(Boolean).join(" · "))}</span>` : ""}</p>
      ${figure}
      <div class="prose">${numbered}</div>
      ${versions.some(Boolean) ? `<p class="applies">Applies to ${escape(versions.filter(Boolean).join(" and "))}.</p>` : ""}
      <nav class="pager" aria-label="More guides">${before}${after}</nav>
      ${support(s, "guide")}
    </article>
    <nav class="toc" aria-label="On this page"><p class="title">On this page</p>${toc}<a class="report" href="${issues(s)}">${icon("chat")}Something wrong here? Tell us</a></nav>
  </div>`;
  return shell({ body: "reading", styles: ["guides.css"], file: page(g.name), title: `${g.title} · Tonewright`, description: g.summary, at: "guides" }, s, main);
}
