/** One public guide, read for the site: its file's name, its kind, its title, the one line the index shows, and its
 * body. */
export interface Guide {
  name: string;
  kind: string;
  title: string;
  summary: string;
  steps: string[];
  html: string;
}

/** A guide's page on the site. */
export const page = (name: string): string => `${name.toLowerCase()}.html`;

/** The anchor GitHub gives a heading: lower case, punctuation but hyphens dropped, spaces as hyphens. */
export function slug(heading: string): string {
  return heading.replace(/<[^>]+>|&(?:[a-z]+|#\d+);/g, "").trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s/g, "-");
}

/** Rendered HTML with an id on every second- and third-level heading, and the second-level ones listed for the page's
 * own contents. */
export function anchored(html: string): { html: string; contents: { id: string; text: string }[] } {
  const contents: { id: string; text: string }[] = [];
  const seen = new Map<string, number>();
  const out = html.replace(/<h([23])([^>]*)>(.*?)<\/h\1>/gs, (_, level: string, attrs: string, inner: string) => {
    const base = slug(inner);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    const id = n ? `${base}-${n}` : base;
    if (level === "2") contents.push({ id, text: inner.replace(/<[^>]+>/g, "").trim() });
    return `<h${level}${attrs} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true">#</a>${inner}</h${level}>`;
  });
  return { html: out, contents };
}
