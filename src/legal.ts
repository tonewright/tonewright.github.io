import { createHash } from "node:crypto";
import { ENGLISH, type Language, TERMS_TRANSLATED } from "./languages.ts";
import { escape, heading, LICENCES_PAGE, root, shell, type Stamp, TERMS_PAGE } from "./site.ts";

/** One product's third-party notices, as its newest release shipped them in `NOTICES.txt`. */
export interface Notices {
  product: string;
  version: string;
  names: number;
  licences: [string, number][];
  url: string;
}

const paragraphs = (text: string): string[] => text.replaceAll("\r\n", "\n").trim().split("\n\n").map((p) => p.replace(/\s*\n\s*/g, " "));

/** The terms' digest, the same however their lines are wrapped. */
export const termsDigest = (text: string): string => createHash("sha256").update(paragraphs(text).join("\n")).digest("hex").slice(0, 16);

/** Whether the terms are still those the translations were made from. */
export const termsTranslated = (text: string): boolean => termsDigest(text) === TERMS_TRANSLATED;

/** The site's terms from `TERMS.txt`: its first line the heading, each blank-line paragraph a paragraph, its mention of
 * `NOTICES.txt` a link to the licences. Another language shows its translation, which says the English one applies, or
 * the English where the translation is not `current`. */
export function termsPage(text: string, s: Stamp, l: Language = ENGLISH, current = termsTranslated(text)): string {
  const w = l.words;
  const translated = l !== ENGLISH && current;
  const [title, ...rest] = translated ? l.terms : paragraphs(text);
  const lang = l === ENGLISH || translated ? "" : ' lang="en"';
  const note = l === ENGLISH ? "" : `<p class="quiet">${translated ? w.legal.translated((t) => `<a href="${root(l)}${TERMS_PAGE}" hreflang="en">${t}</a>`) : w.legal.untranslated}</p>\n    `;
  const body = rest.map((p) => `<p${lang}>${escape(p).replace("NOTICES.txt", `<a href="${LICENCES_PAGE}">NOTICES.txt</a>`)}</p>`).join("\n    ");
  const main = `${heading(w.site.legal, w.site.terms, lang ? `<span${lang}>${escape(title)}</span>` : escape(title))}
  <article class="prose wrap">
    ${note}${body}
  </article>`;
  return shell({ body: "legal", file: TERMS_PAGE, title: `${w.site.terms} · Tonewright`, description: w.legal.termsDescription, language: l }, s, main);
}

/** The third-party licences: per product, how many components it ships and under which licences, each a count, with
 * the link to the `NOTICES.txt` that names every one, its holders and its licence's text. */
export function licencesPage(notices: Notices[], s: Stamp, l: Language = ENGLISH): string {
  const w = l.words.legal;
  const products = notices.map((n) => {
    const { names, licences } = n;
    const rows = licences.map(([licence, count]) => `<li><span>${licence === ENGLISH.words.legal.other ? w.other : escape(licence)}</span><span>${count}</span></li>`).join("");
    return `<section class="licences"><h2>${escape(n.product)} <span>${escape(n.version)}</span></h2><p>${w.includes(escape(n.product), names)} ${w.notices(`<a href="${escape(n.url)}">NOTICES.txt</a>`)}</p><ul>${rows}</ul></section>`;
  });
  const main = `${heading(l.words.site.legal, l.words.site.licences, w.licencesSays)}
  <div class="wrap">${products.length ? products.join("\n  ") : `<p class="quiet">${w.none}</p>`}</div>`;
  return shell({ body: "legal", file: LICENCES_PAGE, title: `${l.words.site.licences} · Tonewright`, description: w.licencesDescription, language: l }, s, main);
}
