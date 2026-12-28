import { escape, heading, LICENCES_PAGE, shell, type Stamp, TERMS_PAGE } from "./site.ts";

/** One product's third-party notices, as its newest release shipped them in `NOTICES.txt`. */
export interface Notices {
  product: string;
  version: string;
  names: number;
  licences: [string, number][];
  url: string;
}

/** The site's terms from `TERMS.txt`: its first line the heading, each blank-line paragraph a paragraph, its mention of
 * `NOTICES.txt` a link to the licences. */
export function termsPage(text: string, s: Stamp): string {
  const [title, ...rest] = text.replaceAll("\r\n", "\n").trim().split("\n\n");
  const paragraphs = rest.map((p) => `<p>${escape(p.replace(/\s*\n\s*/g, " ")).replace("NOTICES.txt", `<a href="${LICENCES_PAGE}">NOTICES.txt</a>`)}</p>`).join("\n    ");
  const main = `${heading("Legal", "Terms", escape(title))}
  <article class="prose wrap">
    ${paragraphs}
  </article>`;
  return shell({ body: "legal", file: TERMS_PAGE, title: "Terms · Tonewright", description: "The terms of the Overtone, Timbre and MCP server beta." }, s, main);
}

/** The third-party licences: per product, how many components it ships and under which licences, each a count, with
 * the link to the `NOTICES.txt` that names every one, its holders and its licence's text. */
export function licencesPage(notices: Notices[], s: Stamp): string {
  const products = notices.map((n) => {
    const { names, licences } = n;
    const rows = licences.map(([licence, count]) => `<li><span>${escape(licence)}</span><span>${count}</span></li>`).join("");
    return `<section class="licences"><h2>${escape(n.product)} <span>${escape(n.version)}</span></h2><p>${escape(n.product)} includes ${names} third-party ${names === 1 ? "component" : "components"}, under the licences below. <a href="${escape(n.url)}">NOTICES.txt</a>, which ships beside it, names each one, who holds its copyright and its licence's full text.</p><ul>${rows}</ul></section>`;
  });
  const main = `${heading("Legal", "Licences", "The third-party components each product ships, and the licences they are under.")}
  <div class="wrap">${products.length ? products.join("\n  ") : `<p class="quiet">No release has shipped its notices yet.</p>`}</div>`;
  return shell({ body: "legal", file: LICENCES_PAGE, title: "Licences · Tonewright", description: "The third-party components Overtone, Timbre and the MCP server ship, and their licences." }, s, main);
}
