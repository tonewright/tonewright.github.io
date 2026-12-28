import type { Language } from "./languages.ts";

/** One guide in one language, read for the site: its file's name, its kind, its title, the one line the index shows,
 * whether the English changed since it was translated, how long the English takes to read, its body with an id on each
 * heading, and its second-level headings. */
export interface Guide {
  name: string;
  language: Language;
  kind: string;
  title: string;
  summary: string;
  outdated: boolean;
  minutes: number;
  html: string;
  contents: { id: string; text: string }[];
}

/** A guide's page on the site. */
export const page = (name: string): string => `${name.toLowerCase()}.html`;

/** The anchor GitHub gives a heading: lower case, punctuation but hyphens dropped, spaces as hyphens. */
export function slug(heading: string): string {
  return heading.replace(/<[^>]+>|&(?:[a-z]+|#\d+);/g, "").trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s/g, "-");
}

/** Rendered HTML without its tags, its characters still escaped: no `<` is left, whatever it held. */
const untagged = (html: string): string => html.split("<").map((part, i) => (i ? part.slice(part.indexOf(">") + 1) : part)).join("");

const HEADING = /<h([23])([^>]*)>(.*?)<\/h\1>/gs;

function ids(html: string): { level: string; id: string }[] {
  const seen = new Map<string, number>();
  return [...html.matchAll(HEADING)].map(([, level, , inner]) => {
    const base = slug(inner);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return { level, id: n ? `${base}-${n}` : base };
  });
}

/** The minutes a rendered guide takes to read. */
export const minutes = (html: string): number => Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 220));

/** Rendered HTML with an id on every second- and third-level heading, and the second-level ones listed for the page's
 * own contents. A translation's headings take the ids of the `english` ones, so a link to a section reaches it in every
 * language; one that no longer has the same headings names its own. */
export function anchored(html: string, english = html): Pick<Guide, "html" | "contents"> {
  const [own, theirs] = [ids(html), ids(english)];
  const same = own.length === theirs.length && own.every((h, i) => h.level === theirs[i].level);
  const contents: Guide["contents"] = [];
  let at = 0;
  const out = html
    .replace(/<a id="user-content-[^"]*" class="anchor"[^>]*>.*?<\/a>/gs, "")
    .replace(HEADING, (_, level: string, attrs: string, inner: string) => {
      const { id } = (same ? theirs : own)[at++];
      if (level === "2") contents.push({ id, text: untagged(inner).trim() });
      return `<h${level}${attrs} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true">#</a>${inner}</h${level}>`;
    });
  return { html: out, contents };
}
