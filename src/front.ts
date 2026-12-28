import { readdirSync } from "node:fs";
import { join } from "node:path";
import { type Guide, page } from "./guides.ts";
import { icon } from "./icons.ts";
import { ENGLISH, type Language } from "./languages.ts";
import { download, english, escape, GUIDES_PAGE, root, shell, SITE, type Stamp } from "./site.ts";

const SHOWN = [
  { file: "shots/win-shorekeeper.webp", name: "Shorekeeper – Faerie Court", tint: "121, 134, 219" },
  { file: "shots/win-augusta.webp", name: "Augusta – Soul Eater", tint: "190, 60, 80" },
  { file: "shots/win-aemeath.webp", name: "Aemeath – Starlight Fox", tint: "196, 122, 190" },
  { file: "shots/win-luuk.webp", name: "Luuk Herssen – Jackal", tint: "96, 86, 170" },
];
const TURN = "shots/turn";

const SIZES = "(min-width: 1120px) 1072px, calc(100vw - 32px)";
const bold = (mod: string) => `<b>${mod}</b>`;
const ticked = (items: string[]) => items.map((t) => `<li>${icon("check")}${t}</li>`).join("");

/** `text` as a span a word, each with the punctuation and space after it, in a language with spaces or without; the
 * words between asterisks are gold. */
export function spoken(text: string, tag: string): string {
  const cut = new Intl.Segmenter(tag, { granularity: "word" });
  const words: { text: string; gold: boolean }[] = [];
  text.split("*").forEach((part, i) => {
    for (const { segment, isWordLike } of cut.segment(part)) {
      if (isWordLike || !words.length) words.push({ text: segment, gold: i % 2 === 1 });
      else words.at(-1)!.text += segment;
    }
  });
  return words.map((w) => `<span${w.gold ? ' class="gold"' : ""}>${w.text}</span>`).join("");
}

/** The site's front page: the download, Timbre showing mods, the Library, a mod in the game, a character the scroll
 * turns, what else Timbre does and each product's claims. */
export function indexPage(guides: Guide[], s: Stamp, l: Language = ENGLISH): string {
  const w = l.words.front;
  const site = l.words.site;
  const r = root(l);
  const en = english(l);
  const frames = readdirSync(join(SITE, TURN)).filter((f) => /^t\d{2}\.webp$/.test(f)).length;
  const releases = `https://github.com/${s.repo}/releases`;
  const wwmi = guides.some((g) => g.name === "FROM-WWMI") ? page("FROM-WWMI") : GUIDES_PAGE;
  const small = (file: string) => r + file.replace(".webp", "-1120.webp");
  const picture = (file: string, width: number) => `src="${r}${file}" srcset="${small(file)} 1120w, ${r}${file} ${width}w" sizes="${SIZES}"`;
  const bars = SHOWN.map((x, i) => `<button type="button" aria-label="${x.name}" data-src="${r}${x.file}" data-srcset="${small(x.file)} 1120w, ${r}${x.file} 2240w" data-tint="${x.tint}" data-alt="${w.shotAlt(x.name)}" data-credit="${escape(w.shotCredit(bold(x.name)))}"${i === 0 ? ' aria-current="true"' : ""}></button>`).join("");
  const main = `  <section class="hero wrap">
    <h1 class="rise">${w.hero.join("<br>")}</h1>
    <p class="lead rise" style="--i:1">${w.lead}</p>
    <div class="go rise" style="--i:2"><a class="btn btn--gold btn--big" href="${download(s)}">${icon("download")}${w.download}</a><a class="btn btn--quiet" href="${r}${GUIDES_PAGE}"${en.attr}>${w.guides}${en.mark}${icon("arrow")}</a></div>
    <small class="rise" style="--i:3">${w.small}</small>
    <div class="shot rise" style="--i:4" id="shot">
      <div class="tilt"><div class="window" id="window"><img ${picture(SHOWN[0].file, 2240)} alt="${w.shotAlt(SHOWN[0].name)}" width="2240" height="1400" fetchpriority="high"></div></div>
      <div class="credit"><span id="credit">${w.shotCredit(bold(SHOWN[0].name))}</span><div class="bars" id="bars">${bars}</div></div>
    </div>
  </section>

  <section class="say wrap"><p id="say">${spoken(w.say, l.tag)}</p></section>

  <section class="lib wrap">
    <div class="lib__head">
      <div><p class="eyebrow eyebrow--gold rise">${w.library.eyebrow}</p><h2 class="rise" style="--i:1">${w.library.title}</h2></div>
      <p class="rise" style="--i:2">${w.library.says}</p>
    </div>
    <div class="lib__shot rise"><img ${picture("shots/library.webp", 2400)} alt="${w.library.alt}" loading="lazy" width="2400" height="1250"></div>
  </section>

  <section class="game wrap">
    <div class="game__head">
      <div><p class="eyebrow eyebrow--gold rise">${w.game.eyebrow}</p><h2 class="rise" style="--i:1">${w.game.title}</h2></div>
      <p class="rise" style="--i:2">${w.game.says}</p>
    </div>
    <figure class="game__shot rise" id="game"><div class="game__frame"><img ${picture("shots/game-augusta.webp", 2000)} alt="${w.game.alt}" loading="lazy" width="2000" height="837"></div><figcaption>${w.game.credit(bold("Augusta – Soul Eater"))}</figcaption></figure>
  </section>

  <section class="turn" id="turn" data-frames="${frames}" data-path="${r}${TURN}/t">
    <div class="turn__stage"><div class="turn__in wrap">
      <div>
        <div class="turn__words">
          ${w.turn.lines.map(([title, says], i) => `<div class="turn__line${i ? "" : " on"}"><h2>${title}</h2><p>${says}</p></div>`).join("\n          ")}
        </div>
        <div class="turn__steps"><i class="on"></i><i></i><i></i></div>
        <p class="turn__cap">${w.turn.credit(bold("Shorekeeper – Faerie Court"))}</p>
      </div>
      <div class="turn__fig"><img src="${r}${TURN}/t00.webp" alt="${w.turn.alt}" width="606" height="1160" loading="lazy"></div>
    </div></div>
  </section>

  <section class="more wrap">
    <h2 class="rise">${w.more.title[0]} <span>${w.more.title[1]}</span></h2>
    <div class="tiles">
      <div class="tile tile--wide rise">
        <div><h3>${w.more.paint[0]}</h3><p>${w.more.paint[1]}</p></div>
        <div class="pic"><img ${picture("shots/paint.webp", 2400)} alt="${w.more.paintAlt}" loading="lazy" width="2400" height="1250"></div>
      </div>
      <div class="tile tile--half tile--fit rise">
        <h3>${w.more.switches[0]}</h3><p>${w.more.switches[1]}</p>
        <div class="pic"><img src="${r}shots/crop-variants.webp" alt="${w.more.switchesAlt}" loading="lazy" width="790" height="416"></div>
      </div>
      <div class="tile tile--half tile--fit rise" style="--i:1">
        <h3>${w.more.page[0]}</h3><p>${w.more.page[1]}</p>
        <div class="pic"><img src="${r}shots/crop-actions.webp" alt="${w.more.pageAlt}" loading="lazy" width="790" height="184"></div>
      </div>
      <div class="tile tile--third rise"><h3>${w.more.loadouts[0]}</h3><p>${w.more.loadouts[1]}</p><div class="keys"><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd></div></div>
      <div class="tile tile--third rise" style="--i:1"><h3>DirectX 12</h3><p>${w.more.directx}</p><div class="keys"><span class="big">12</span></div></div>
      <div class="tile tile--third rise" style="--i:2"><h3>${w.more.wwmi[0]}</h3><p>${w.more.wwmi[1]}</p><div class="keys"><a class="btn btn--small" href="${r}${wwmi}"${en.attr}>${w.more.wwmiLink}${en.mark}${icon("arrow")}</a></div></div>
    </div>
  </section>

  <section class="two wrap">
    <div class="rise"><p class="eyebrow">${w.overtone.eyebrow}</p><h3>Overtone</h3><p class="says">${w.overtone.says}</p><ul>${ticked(w.overtone.claims)}</ul></div>
    <div class="rise" style="--i:1"><p class="eyebrow">${w.timbre.eyebrow}</p><h3>Timbre</h3><p class="says">${w.timbre.says}</p><ul>${ticked(w.timbre.claims)}</ul></div>
  </section>

  <section class="end wrap"><div class="end__card rise">
    <img class="end__bg" ${picture("shots/game-hsin-rover.webp", 2000)} alt="" loading="lazy" width="2000" height="837">
    <div>
      <img class="mark" src="${r}mark.svg" alt="" width="60" height="60">
      <h2>${w.end.title}</h2>
      <p>${w.end.says}</p>
      <p class="support">${w.end.donations}<a href="${escape(s.kofi)}">${site.support}</a></p>
      <div class="go"><a class="btn btn--gold btn--big" href="${download(s)}">${icon("download")}${w.download}</a><a class="btn btn--quiet" href="${releases}">${site.releases}${icon("arrow")}</a></div>
      <small>${w.end.caption}</small>
    </div>
  </div></section>`;
  return shell({ body: "front", styles: ["front.css"], scripts: ["front.js"], file: "index.html", title: w.title, description: w.description, language: l }, s, main);
}
