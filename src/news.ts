import { icon } from "./icons.ts";
import { ENGLISH, type Language } from "./languages.ts";
import { escape, NEWS_PAGE, type Released, shell, type Stamp } from "./site.ts";

const shown = (l: Language) => [{ id: "timbre", short: "Timbre" }, { id: "runtime", short: "Overtone" }, { id: "mcp", short: l.words.news.mcp }];

/** A release's day from its version, `YY.MMDD.N` with the month unpadded (`26.105.0` is 5 January 2026), as a player
 * reads a date and its year in `tag`'s language; null for any other version. */
export function releaseDay(version: string, tag = ENGLISH.tag): { iso: string; day: string; year: string } | null {
  const m = /^(\d{2})\.(\d{1,2})(\d{2})\.\d+$/.exec(version);
  if (!m || +m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > 31) return null;
  const iso = `20${m[1]}-${m[2].padStart(2, "0")}-${m[3]}`;
  const day = new Intl.DateTimeFormat(tag === "en" ? "en-GB" : tag, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(iso));
  return { iso, day, year: `20${m[1]}` };
}

function card(r: Released, l: Language): string {
  const w = l.words.news;
  const short = shown(l).find((p) => p.id === r.product)!.short;
  const body = r.html.replace(/<h3 class="heading-element">(\w+)<\/h3>/g, (_, word: string) => `<h3 class="heading-element" data-tag="${word.toLowerCase()}">${word}</h3>`);
  const brief = !r.html.includes("<blockquote>") && (r.html.match(/<h3/g)?.length ?? 0) < 2 ? " small" : "";
  return `<article class="card rel${brief} rise" data-p="${r.product}"><div class="rel__head"><i class="dot"></i><h2>${short}</h2><span>${escape(r.version)}</span><a href="${escape(r.page)}" aria-label="${w.cardLabel(`${short} ${escape(r.version)}`)}"><span>${w.onGitHub}</span>${icon("external")}</a></div>${l === ENGLISH ? body : `<div class="rel__told" lang="en">${body}</div>`}</article>`;
}

/** What's new: each run of releases made on one day under that day, newest first, each product's notes on a card of
 * its colour, filtered by product. The notes are English whatever `l` is. */
export function newsPage(news: Released[], s: Stamp, l = ENGLISH): string {
  const w = l.words.news;
  const products = shown(l);
  const days: { day: ReturnType<typeof releaseDay>; key: string; releases: Released[] }[] = [];
  for (const r of news) {
    const day = releaseDay(r.version, l.tag);
    const key = day?.iso ?? r.title;
    if (days.at(-1)?.key === key) days.at(-1)!.releases.push(r);
    else days.push({ day, key, releases: [r] });
  }
  const order = (r: Released) => products.findIndex((p) => p.id === r.product);
  const feed = days
    .map(({ day, releases }, i) => {
      const when = day ? `<time datetime="${day.iso}">${day.day}</time><small>${day.year}</small>` : "";
      const latest = i === 0 ? `<span class="latest"><i></i>${w.latest}</span>` : "";
      return `<section class="day"><div class="when">${when}${latest}</div><div class="told">${releases.toSorted((a, b) => order(a) - order(b)).map((r) => card(r, l)).join("")}</div></section>`;
    })
    .join("\n");
  const chips = [`<button type="button" class="chip" data-f="all" aria-pressed="true">${w.all}</button>`, ...products.map((p) => `<button type="button" class="chip" data-f="${p.id}" aria-pressed="false"><i></i>${p.short}</button>`)].join("");
  const main = `  <section class="page-head wrap">
    <p class="eyebrow eyebrow--gold rise">${l.words.site.news}</p>
    <h1 class="rise" style="--i:1">${w.title}</h1>
    <p class="rise" style="--i:2">${w.says}${l === ENGLISH ? "" : ` ${w.english}`}</p>
    <div class="head-row rise" style="--i:3">${days.length ? `<div class="chips" id="chips">${chips}</div>` : ""}<a class="btn btn--quiet btn--small" href="https://github.com/${s.repo}/releases">${w.releases}${icon("external")}</a></div>
  </section>
  <section class="feed wrap" id="feed">${days.length ? feed : `<p class="quiet">${w.none}</p>`}</section>
  <p class="empty wrap" id="empty" hidden>${w.noneOfThis}</p>`;
  return shell({ body: "news", styles: ["news.css"], file: NEWS_PAGE, title: `${l.words.site.news} · Tonewright`, description: w.description, at: "news", language: l }, s, main);
}
