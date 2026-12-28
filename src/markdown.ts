import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as pause } from "node:timers/promises";

const KEPT = join(import.meta.dirname, "../.local/markdown");
const AT_ONCE = 8;

async function ask(markdown: string): Promise<string> {
  const token = process.env.GITHUB_TOKEN;
  for (let attempt = 1; ; attempt++) {
    const got = await fetch("https://api.github.com/markdown", {
      method: "POST",
      headers: { "content-type": "application/json", "user-agent": "tonewright-site", ...(token && { authorization: `Bearer ${token}` }) },
      body: JSON.stringify({ text: markdown, mode: "markdown" }),
      signal: AbortSignal.timeout(30_000),
    }).catch((e: Error) => e);
    if (got instanceof Response && got.ok) return got.text();
    const why = got instanceof Response ? `answered ${got.status}` : got.message;
    if (got instanceof Response && [403, 429].includes(got.status) && !token)
      throw Error(`GitHub renders the guides and takes 60 an hour without a token (${why}). Set GITHUB_TOKEN, such as from \`gh auth token\`.`);
    if (attempt === 5 || (got instanceof Response && got.status < 500 && ![403, 429].includes(got.status))) throw Error(`GitHub did not render a guide: it ${why}`);
    // It says how long to wait when it is asked too much at once.
    const wait = got instanceof Response ? Number(got.headers.get("retry-after")) : 0;
    await pause(Math.min(Math.max(wait, attempt * 5), 60) * 1000);
  }
}

let running = 0;
const waiting: (() => void)[] = [];

/** GitHub's own rendering of `markdown`, which leaves out scripts and any other unsafe HTML. What it answered is kept
 * under `.local/`, so a build asks only for what changed. */
export async function github(markdown: string): Promise<string> {
  const kept = join(KEPT, createHash("sha256").update(markdown).digest("hex") + ".html");
  const had = await readFile(kept, "utf8").catch(() => null);
  if (had !== null) return had;
  if (running >= AT_ONCE) await new Promise<void>((go) => waiting.push(go));
  else running++;
  try {
    const html = await ask(markdown);
    await mkdir(KEPT, { recursive: true });
    await writeFile(kept, html);
    return html;
  } finally {
    const next = waiting.shift();
    if (next) next();
    else running--;
  }
}
