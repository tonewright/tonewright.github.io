import { icon } from "./icons.ts";
import { escape, NEWS_PAGE, type Released, shell, type Stamp } from "./site.ts";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHOWN = [{ id: "timbre", short: "Timbre" }, { id: "runtime", short: "Overtone" }, { id: "mcp", short: "MCP server" }];

/** A release's day from its version, `YY.MMDD.N` with the month unpadded (`26.105.0` is 5 January 2026), as a player
 * reads a date and its year; null for any other version. */
export function releaseDay(version: string): { iso: string; day: string; year: string } | null {
  const m = /^(\d{2})\.(\d{1,2})(\d{2})\.\d+$/.exec(version);
  if (!m || +m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > 31) return null;
  return { iso: `20${m[1]}-${m[2].padStart(2, "0")}-${m[3]}`, day: `${+m[3]} ${MONTHS[+m[2] - 1]}`, year: `20${m[1]}` };
}

function card(r: Released): string {
  const short = SHOWN.find((p) => p.id === r.product)!.short;
  const body = r.html.replace(/<h3 class="heading-element">(\w+)<\/h3>/g, (_, word: string) => `<h3 class="heading-element" data-tag="${word.toLowerCase()}">${word}</h3>`);
  const brief = !r.html.includes("<blockquote>") && (r.html.match(/<h3/g)?.length ?? 0) < 2 ? " small" : "";
  return `<article class="card rel${brief} rise" data-p="${r.product}"><div class="rel__head"><i class="dot"></i><h2>${short}</h2><span>${escape(r.version)}</span><a href="${escape(r.page)}" aria-label="${short} ${escape(r.version)} on GitHub"><span>On GitHub</span>${icon("external")}</a></div>${body}</article>`;
}

/** What's new: each run of releases made on one day under that day, newest first, each product's notes on a card of
 * its colour, filtered by product. */
export function newsPage(news: Released[], s: Stamp): string {
  const days: { day: ReturnType<typeof releaseDay>; key: string; releases: Released[] }[] = [];
  for (const r of news) {
    const day = releaseDay(r.version);
    const key = day?.iso ?? r.title;
    if (days.at(-1)?.key === key) days.at(-1)!.releases.push(r);
    else days.push({ day, key, releases: [r] });
  }
  const order = (r: Released) => SHOWN.findIndex((p) => p.id === r.product);
  const feed = days
    .map(({ day, releases }, i) => {
      const when = day ? `<time datetime="${day.iso}">${day.day}</time><small>${day.year}</small>` : "";
      const latest = i === 0 ? '<span class="latest"><i></i>Latest</span>' : "";
      return `<section class="day"><div class="when">${when}${latest}</div><div class="told">${releases.toSorted((a, b) => order(a) - order(b)).map(card).join("")}</div></section>`;
    })
    .join("\n");
  const chips = [`<button type="button" class="chip" data-f="all" aria-pressed="true">All</button>`, ...SHOWN.map((p) => `<button type="button" class="chip" data-f="${p.id}" aria-pressed="false"><i></i>${p.short}</button>`)].join("");
  const main = `  <section class="page-head wrap">
    <p class="eyebrow eyebrow--gold rise">What's new</p>
    <h1 class="rise" style="--i:1">What changed, release by release.</h1>
    <p class="rise" style="--i:2">Every release of Overtone, Timbre and the MCP server, newest first. Timbre brings each one to you.</p>
    <div class="head-row rise" style="--i:3">${days.length ? `<div class="chips" id="chips">${chips}</div>` : ""}<a class="btn btn--quiet btn--small" href="https://github.com/${s.repo}/releases">All releases on GitHub${icon("external")}</a></div>
  </section>
  <section class="feed wrap" id="feed">${days.length ? feed : `<p class="quiet">No release has said what changed yet.</p>`}</section>
  <p class="empty wrap" id="empty" hidden>No release of this one yet.</p>`;
  return shell({ body: "news", styles: ["news.css"], file: NEWS_PAGE, title: "What's new · Tonewright", description: "What each release of Overtone, Timbre and the MCP server changed.", at: "news" }, s, main);
}
