import { type Guide, page } from "./guides.ts";
import { type Glyph, icon } from "./icons.ts";
import { ENGLISH, type Language } from "./languages.ts";
import { english, escape, GUIDES_PAGE, inline, issues, PROJECTS_PAGE, root, shell, support, type Stamp } from "./site.ts";
import type { Words } from "./words/en.ts";

type Topic = keyof Words["guides"]["topics"];

const topics: [Topic, Glyph, string[]][] = [
  ["start", "book", ["GETTING-STARTED", "FROM-WWMI", "MAC-AND-LINUX"]],
  ["play", "play", ["PLAY", "ADD-MODS", "OUTFITS", "FACES", "BODY"]],
  ["create", "cube", ["CREATE-A-MOD", "EDIT-IN-BLENDER", "MOVE-A-PIECE", "PAINT-WEIGHTS", "COPY-FOR-WWMI"]],
  ["paint", "brush", ["PAINT", "SEE-THROUGH", "FINISHES", "SHADERS"]],
  ["controls", "file", ["WRITE-A-DESCRIPTION", "LAY-OUT-CONTROLS", "TRANSLATE-NAMES", "DESCRIPTION"]],
  ["rigs", "loadout", ["FORMS", "BONES", "SKELETON"]],
  ["ai", "chat", ["AI-APPS", "AI-APP-TOOLS"]],
  ["help", "wrench", ["TROUBLESHOOT"]],
];

const tasks: [keyof Words["guides"]["tasks"], Glyph][] = [
  ["ADD-MODS", "plus"], ["OUTFITS", "loadout"], ["EDIT-IN-BLENDER", "cube"], ["PAINT", "brush"], ["BONES", "file"], ["TROUBLESHOOT", "wrench"],
];

const FIGURES: Record<keyof Words["guides"]["figures"], string> = { "GETTING-STARTED": "shots/library", PAINT: "shots/paint" };

const NUMBER = String.raw`(\d+)\.\s+`;
const has = <T extends object>(table: T, key: string): key is string & keyof T => Object.hasOwn(table, key);

/** A guide's address seen from a page in `l`, and the mark of one it has only in English. */
const to = (g: Guide, l: Language) => (g.language === l ? { href: page(g.name), attr: "", mark: "" } : { href: root(l) + page(g.name), ...english(l) });

/** A guide's title on a page in `l`, said to be English where it is, with the mark of it. */
const titled = (g: Guide, l: Language) => (g.language === l ? escape(g.title) : `<span lang="${g.language.tag}">${escape(g.title)}</span>${english(l).mark}`);

const source = (s: Stamp, does: string, path: string) => `https://github.com/${s.site}/${does}/main/${path}`;

/** Keep navigation stable across exports and include new guides before they have a topic. */
export function shelve(guides: Guide[], l: Language = ENGLISH) {
  const w = l.words.guides;
  const remaining = new Map(guides.map(g => [g.name, g]));
  const shelves = topics.map(([id, glyph, names]) => ({
    id: id as string, title: w.topics[id], glyph,
    guides: names.flatMap(name => {
      const guide = remaining.get(name);
      remaining.delete(name);
      return guide ? [guide] : [];
    }),
  })).filter(group => group.guides.length);
  if (remaining.size) shelves.push({ id: "more", title: w.more, glyph: "book", guides: [...remaining.values()] });
  return shelves;
}

function search(l: Language, article = false) {
  const w = l.words.guides;
  return `<form role="search" class="q" action="${GUIDES_PAGE}">
    ${icon("search")}<input type="search" name="q" id="query" aria-label="${w.search}" placeholder="${article ? w.searchAll : w.searchFor}">
    <kbd aria-hidden="true">/</kbd></form>`;
}

/** The guides' index in `l`, whose guides are its own and the English one of each it lacks. */
export function guidesPage(guides: Guide[], s: Stamp, l: Language = ENGLISH): string {
  const w = l.words.guides;
  const r = root(l);
  const groups = shelve(guides, l);
  const known = new Map(guides.map(g => [g.name, g]));
  const buttons = groups.map(({id, glyph, title, guides}) =>
    `<button data-group="${id}" data-title="${escape(title)}">${icon(glyph)}${escape(title)}<span>${guides.length}</span></button>`).join("");
  const shortcuts = tasks.filter(([name]) => known.has(name)).map(([name, glyph]) => {
    const { href, attr, mark } = to(known.get(name)!, l);
    return `<a href="${href}"${attr}>${icon(glyph)}<span>${w.tasks[name]}${mark}</span>${icon("arrow")}</a>`;
  }).join("");
  const first = known.get("GETTING-STARTED");
  const start = first && to(first, l);
  const starter = start ? `<a href="${start.href}"${start.attr} class="starter">
    <div><p class="kicker">${w.starter.kicker}</p><h2>${w.starter.title}</h2><p>${w.starter.says}</p>
    <span>${w.topics.start}${start.mark} ${icon("arrow")}</span></div><img src="${r}shots/library-1120.webp" width="1120" height="583" alt="${w.starter.alt}"></a>` : "";
  const entries = groups.map(group => group.guides.map(g => {
    const { href, attr } = to(g, l);
    const lang = g.language === l ? "" : ` lang="${g.language.tag}"`;
    const sections = g.contents.filter(c => c.id).map(c =>
      `<a hidden class="deep" href="${href}#${c.id}"${attr}${lang}>${c.text.replaceAll("<", "&lt;")}</a>`).join("");
    return `<article data-topic="${group.id}"><a class="res" href="${href}"${attr}><b>${titled(g, l)}</b><span>${escape(group.title)}</span></a>
      <p${lang}>${inline(g.summary)}</p>${sections}</article>`;
  }).join("")).join("\n");
  const main = `<div class="library">
    <nav class="navtopics" aria-label="${w.topicsLabel}"><div class="kicker">${w.browse}</div>
      <button data-group="" data-title="${w.all}" aria-current="true">${icon("book")}${w.all}<span>${guides.length}</span></button>
      ${buttons}<p class="kicker">${w.moreFrom}</p><a href="${PROJECTS_PAGE}">${icon("external")}${l.words.projects.title}</a>
    </nav>
    <div class="shelf"><div class="libraryTitle"><h1>${l.words.site.guides}</h1>${search(l)}</div>
      <div class="overview">${starter}${shortcuts ? `<h2>${w.common}</h2><div class="tasks">${shortcuts}</div>` : ""}</div>
      <section class="results" data-found="${w.found}"><h2 aria-live="polite" aria-atomic="true"><span>${w.all}</span> <small>${guides.length}</small></h2>
      <p id="none" hidden>${w.nothing((t) => `<button type="button" class="link">${t}</button>`)}</p>
      ${entries}</section>
      <p class="help">${w.stuck(escape(s.discord), issues(s))}</p>
      <p class="help help--more">${w.improve(source(s, "tree", "guides"))}</p>
    </div>
  </div>`;
  return shell({ body: "guides", styles: ["guides.css"], scripts: ["guides.js"], file: GUIDES_PAGE, title: `${l.words.site.guides} · Overtone`, description: w.description, at: "guides", language: l }, s, main);
}

/** One guide's page: the guides beside it by group, its rendered body with each numbered section's number set apart,
 * its picture where it has one, and its own contents. */
export function guidePage(g: Guide, guides: Guide[], s: Stamp): string {
  const l = g.language;
  const w = l.words.guides;
  const r = root(l);
  const shelves = shelve(guides, l);
  const order = shelves.flatMap(x => x.guides);
  const at = order.findIndex((x) => x.name === g.name);
  const group = shelves.find((x) => x.guides.some((y) => y.name === g.name))!.title;
  const link = (x: Guide) => {
    const { href, attr } = to(x, l);
    return `<a href="${href}"${attr}${x.name === g.name ? ' aria-current="page"' : ""}>${titled(x, l)}</a>`;
  };
  const beside = (x: Guide, where: string, says: string) => {
    const { href, attr } = to(x, l);
    return `<a class="card ${where}" href="${href}"${attr}><small>${says}</small><strong>${titled(x, l)}</strong></a>`;
  };
  const side = shelves.map(x => `<details${x.title === group ? " open" : ""}>
    <summary>${icon(x.glyph)}${escape(x.title)}</summary>${x.guides.map(link).join("")}</details>`).join("");
  const toc = g.contents.filter((c) => !c.id.startsWith("for-")).map((c) => `<a href="#${c.id}">${c.text.replace(new RegExp(`^${NUMBER}`), "")}</a>`).join("");
  const before = at > 0 ? beside(order[at - 1], "earlier", icon("arrow") + w.previous) : "<span></span>";
  const after = at < order.length - 1 ? beside(order[at + 1], "later", w.next + icon("arrow")) : "";
  const versions = [s.timbre && `Timbre ${s.timbre}`, s.runtime && `Overtone ${s.runtime}`].filter((v) => !!v) as string[];
  const figure = has(FIGURES, g.name) ? `<figure class="figure rise"><img src="${r}${FIGURES[g.name]}.webp" srcset="${r}${FIGURES[g.name]}-1120.webp 1120w, ${r}${FIGURES[g.name]}.webp 2400w" sizes="(min-width: 860px) 720px, 100vw" alt="" width="2400" height="1250"><figcaption>${w.figures[g.name]}</figcaption></figure>` : "";
  const outdated = g.outdated ? `<p class="outdated rise" role="note">${w.outdated((t) => `<a class="link" href="${r}${page(g.name)}" hreflang="en">${t}</a>`)}</p>` : "";
  const applies = versions.length ? `${w.applies(escape(new Intl.ListFormat(l.tag).format(versions)))} ` : "";
  const edit = `<a class="link" href="${source(s, "edit", `guides/${l.folder || "en/"}${g.name}.md`)}">${l === ENGLISH ? w.edit : w.editTranslation}</a>`;
  const translate = l === ENGLISH ? ` · <a class="link" href="${source(s, "blob", "CONTRIBUTING.md#translate-a-guide")}">${w.translate}</a>` : "";
  const numbered = g.html
    .replace(new RegExp(`(<h2[^>]*>(?:<a class="anchor"[^>]*>#</a>)?)${NUMBER}`, "g"), '$1<span class="n">$2</span>')
    .replace(/<ol start="(\d+)"/g, (ol, start: string) => `${ol} style="counter-reset: step ${+start - 1}"`);
  const main = `  <div class="doc">
    <nav class="librarynav" aria-label="${l.words.site.guides}">
      ${search(l, true)}<a class="return" href="${GUIDES_PAGE}">← &nbsp; ${w.all}</a>${side}
    </nav>
    <article class="article">
      <details class="picker"><summary><span>${l.words.site.guides} · <b>${escape(g.title)}</b></span>${icon("arrow")}</summary><a class="link" href="${GUIDES_PAGE}">${w.searchAll}</a>${order.map(link).join("")}</details>
      <p class="crumbs rise"><a href="${GUIDES_PAGE}">${l.words.site.guides}</a><span>/</span><span>${escape(group)}</span></p>
      <h1 class="rise" style="--i:1">${escape(g.title)}</h1>
      ${g.summary ? `<p class="lead rise" style="--i:2">${inline(g.summary)}</p>` : ""}
      <p class="meta rise" style="--i:3"><span class="kind">${has(w.kinds, g.kind) ? w.kinds[g.kind] : escape(g.kind)}</span><span>${w.minutes(g.minutes)}</span>${versions.length ? `<span>${escape(versions.join(" · "))}</span>` : ""}</p>
      ${outdated}
      ${figure}
      <div class="prose">${numbered}</div>
      <p class="applies">${applies}${edit}${translate}</p>
      <nav class="pager" aria-label="${w.more}">${before}${after}</nav>
      ${support(s, l.words.projects.supportLabel, ...w.useful, l.words.site.support)}
    </article>
    <nav class="toc" aria-label="${w.onThisPage}"><p class="title">${w.onThisPage}</p>${toc}<a class="report" href="${issues(s)}">${icon("chat")}${w.wrong}</a></nav>
  </div>`;
  return shell({ body: "reading", styles: ["guides.css"], scripts: ["guides.js"], file: page(g.name), title: `${g.title} · Overtone`, description: g.summary, at: "guides", language: l }, s, main);
}
