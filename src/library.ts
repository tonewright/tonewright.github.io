import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { anchored, type Guide, minutes, page } from "./guides.ts";
import { ENGLISH, type Language, LANGUAGES } from "./languages.ts";
import { GUIDES_PAGE } from "./site.ts";

/** The folder the guides are written in: a folder a language, `en` the source, and the pictures they share. */
export const GUIDES = join(import.meta.dirname, "../guides");

/** The kinds a guide is. */
export const KINDS = ["tutorial", "how-to", "reference", "explanation"];

/** The most characters a guide's lines hold outside its code blocks. */
const LONGEST = 24_000;

/** One guide as it is written in one language: what its head says, its first heading, and the text after it. */
export interface Source {
  name: string;
  language: Language;
  kind: string;
  summary: string;
  /** The digest of the English a translation was made from. */
  from: string;
  title: string;
  body: string;
  digest: string;
}

/** Turns a guide's Markdown into HTML. */
export type Render = (markdown: string) => Promise<string>;

/** A guide's name in a language's folder. */
export const file = (s: Pick<Source, "name" | "language">): string => `guides/${s.language.folder || "en/"}${s.name}.md`;

/** A guide read from its text. */
export function read(name: string, language: Language, text: string): Source {
  const lines = text.replace(/^\uFEFF/, "").replaceAll("\r\n", "\n");
  const [, head = "", rest = lines] = /^---\n(.*?)\n---\n(.*)$/s.exec(lines) ?? [];
  const said = new Map(head.split("\n").map((l) => [l.split(":")[0].trim(), l.slice(l.indexOf(":") + 1).trim().replace(/^"(.*)"$/, "$1")]));
  const [, title = "", body = rest] = /^\s*# ([^\n]+)\n(.*)$/s.exec(rest) ?? [];
  const digest = createHash("sha256").update(lines).digest("hex").slice(0, 12);
  return { name, language, kind: said.get("kind") ?? "", summary: said.get("summary") ?? "", from: said.get("from") ?? "", title: title.trim(), body: body.trim(), digest };
}

/** Whether a translation was made from the English as it is now. */
export const current = (s: Source, english: Source): boolean => s.from === english.digest;

const prose = (text: string): string => text.replace(/^( *)(```+|~~~+)[^\n]*\n.*?^ *\2[^\n]*$/gms, "");
const headings = (text: string): string[] => [...prose(text).matchAll(/^(#{2,3}) (.+)$/gm)].map((m) => `${m[1]} ${m[2].trim()}`);
const links = (text: string): string[] => [...prose(text).replace(/`+[^`]*`+/g, "").matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)].map((m) => m[1]);

/** Where a guide departs from its kind's sections, as guides/README.md gives them. */
function skeleton(kind: string, body: string): string[] {
  const sections = headings(body).filter((h) => h.startsWith("## ")).map((h) => h.slice(3));
  const faults: string[] = [];
  const next = sections.indexOf("Next");
  if (next < 0) faults.push("has no `## Next`");
  const before = next < 0 ? sections : sections.slice(0, next);
  const after = next < 0 ? undefined : sections.slice(next + 1).find((h) => !h.startsWith("For "));
  if (after) faults.push(`has \`## ${after}\` after \`## Next\`, where only a \`## For …\` section goes`);
  const early = before.find((h) => h.startsWith("For "));
  if (early) faults.push(`has \`## ${early}\` before \`## Next\`, where only the player's sections go`);
  if (["tutorial", "how-to"].includes(kind) && sections[0] !== "Before you start") faults.push("does not open with `## Before you start`");
  if (kind === "tutorial") {
    const steps = before.filter((h) => h !== "Before you start");
    const loose = steps.find((h) => !/^\d+\. /.test(h));
    if (!steps.length) faults.push("has no numbered steps");
    if (loose) faults.push(`has \`## ${loose}\` among its steps, which are numbered`);
  }
  return faults;
}

/** What is wrong with a guide, a sentence each. A translation of the English as it is now has its sections and links;
 * one the English has moved past is held to nothing the change may have moved. */
export function faults(s: Source, english: Map<string, Source>, pictures: Set<string>): string[] {
  const found: string[] = [];
  if (!s.title) found.push("has no `# Title` under its head");
  if (!s.summary) found.push("has no `summary:` at its head");
  const strange = links(s.body).filter((l) => !(/^https:\/\//.test(l) || l.startsWith("#") || /^\.\.\/images\//.test(l) || /^[A-Z0-9-]+\.md(#|$)/.test(l)));
  const lost = links(s.body).filter((l) => l.startsWith("../images/") && !pictures.has(l.slice("../images/".length)));
  found.push(...strange.map((l) => `links to ${l}: link another guide (\`PLAY.md\`), a picture (\`../images/name.webp\`), a section (\`#next\`) or an https address`));
  found.push(...lost.map((l) => `shows ${l}, which guides/images does not hold`));
  if (s.language === ENGLISH) {
    if (!KINDS.includes(s.kind)) found.push(`has no \`kind:\` at its head: one of ${KINDS.join(", ")}`);
    found.push(...skeleton(s.kind, s.body));
    found.push(...links(s.body).filter((l) => /^[A-Z0-9-]+\.md/.test(l) && !english.has(l.split(".md")[0])).map((l) => `links to ${l}, which is no guide`));
    const gender = /\b(?:she|hers?|herself|he|him|his|himself)\b/i.exec(`${s.title}\n${s.summary}\n${s.body}`);
    if (gender) found.push(`says \`${gender[0]}\`: a character has no gender, so say the character or its name`);
    if (prose(s.body).replaceAll("\n", "").length > LONGEST) found.push(`is over ${LONGEST} characters: it has become two guides`);
    return found;
  }
  const source = english.get(s.name);
  if (!source) return [...found, "translates no English guide"];
  if (!/^[0-9a-f]{12}$/.test(s.from)) return [...found, `does not say which English it was made from: put \`from: ${source.digest}\` on a line of its own under the first \`---\``];
  if (!current(s, source)) return found;
  const [mine, theirs] = [s, source].map((g) => headings(g.body));
  const at = theirs.findIndex((h, i) => mine[i]?.split(" ")[0] !== h.split(" ")[0]);
  if (at >= 0) found.push(`lacks the English's \`${theirs[at]}\`: a translation has the same headings in the same order`);
  else if (mine.length > theirs.length) found.push(`has \`${mine[theirs.length]}\`, a heading the English does not have`);
  const known = new Set(links(source.body));
  found.push(...links(s.body).filter((l) => !known.has(l)).map((l) => `links to ${l}, which the English does not: keep each link as the English writes it`));
  return found;
}

/** Every guide as written, English first, the pictures they share, and what is wrong with each. A file that is no guide,
 * picture or language throws. */
export async function sources(folder = GUIDES): Promise<{ guides: Source[]; pictures: string[]; wrong: { file: string; says: string }[] }> {
  const guides: Source[] = [];
  for (const l of LANGUAGES) {
    const dir = join(folder, l.folder || "en");
    const names = (await readdir(dir).catch((e: NodeJS.ErrnoException) => { if (e.code === "ENOENT" && l !== ENGLISH) return []; throw e; })).sort();
    for (const name of names) {
      if (!/^[A-Z0-9-]+\.md$/.test(name)) throw Error(`guides/${l.folder || "en/"}${name} is no guide's name, such as GETTING-STARTED.md`);
      guides.push(read(name.slice(0, -3), l, await readFile(join(dir, name), "utf8")));
    }
  }
  const folders = [...LANGUAGES.map((l) => l.folder.slice(0, -1) || "en"), "images", "README.md"];
  const stray = (await readdir(folder)).find((f) => !folders.includes(f));
  if (stray) throw Error(`guides/${stray} is the folder of no language: ${folders.slice(0, -2).join(", ")}`);
  const pictures = await readdir(join(folder, "images"));
  const bad = pictures.find((f) => !/^[\w-]+\.(webp|png|jpe?g)$/.test(f));
  if (bad) throw Error(`guides/images/${bad} is no picture's name`);
  const english = new Map(guides.filter((g) => g.language === ENGLISH).map((g) => [g.name, g]));
  const wrong = guides.flatMap((g) => faults(g, english, new Set(pictures)).map((says) => ({ file: file(g), says })));
  return { guides, pictures, wrong };
}

/** `text` with each link to a guide pointed at its page seen from a page in `l`, the English one where `l` has none, and
 * each picture at the site's. One to a guide there is no longer goes to the index. */
export function relinked(text: string, l: Language, all: Source[]): string {
  const root = l.folder ? "../" : "";
  const at = (name: string) => {
    if (all.some((g) => g.name === name && g.language === l)) return page(name);
    return root + (all.some((g) => g.name === name) ? page(name) : GUIDES_PAGE);
  };
  return text
    .replace(/\]\(\s*<?([A-Z0-9-]+)\.md(#[^)>\s]*)?>?(\s+"[^"]*")?\s*\)/g, (_, name: string, anchor = "", title = "") => `](${at(name)}${anchor}${title})`)
    .replace(/\]\(\s*(<?)\.\.\/images\//g, `]($1${root}images/`);
}

/** Each translation the English has moved past, with the digest of the English now. */
export function outdated(all: Source[]): { guide: Source; digest: string }[] {
  const english = new Map(all.filter((g) => g.language === ENGLISH).map((g) => [g.name, g]));
  return all.filter((g) => g.language !== ENGLISH && !current(g, english.get(g.name)!)).map((guide) => ({ guide, digest: english.get(guide.name)!.digest }));
}

/** The guides rendered. */
export async function rendered(all: Source[], render: Render): Promise<Guide[]> {
  const english = new Map(all.filter((g) => g.language === ENGLISH).map((g) => [g.name, g]));
  const html = new Map(await Promise.all(all.map(async (g) => [g, await render(relinked(g.body, g.language, all))] as const)));
  return all.map((g) => {
    const from = english.get(g.name)!;
    return {
      name: g.name,
      language: g.language,
      kind: from.kind,
      title: g.title,
      summary: g.summary,
      outdated: g !== from && !current(g, from),
      minutes: minutes(html.get(from)!),
      ...anchored(html.get(g)!, html.get(from)!),
    };
  });
}
