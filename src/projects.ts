import { readFileSync } from "node:fs";
import { icon } from "./icons.ts";
import { ENGLISH, type Language } from "./languages.ts";
import { escape, PROJECTS_PAGE, root, shell, support, type Stamp } from "./site.ts";

/** The projects of each group, in the order the page lists them. */
export const groups = [
  ["geometry", ["Tactile", "Contour", "Legato", "Unison", "Inlay"]],
  ["rendering", ["Scena", "Tessitura", "Baton", "Lumen"]],
  ["files", ["Urtext", "Clef", "Stave", "Lexicon"]],
  ["runtime", ["Prelude", "Backline", "Tacet", "Metronome"]],
] as const;

const github = "https://github.com/tonewright";
const revision = readFileSync(new URL("../tactile.rev", import.meta.url), "utf8").trim();
if (!/^[0-9a-f]{40}$/.test(revision)) throw Error("Invalid demo revision");

function feature(demo: boolean, l: Language) {
  const w = l.words.projects;
  const r = root(l);
  if (demo) return `<section class="feature">
    <div><p class="eyebrow eyebrow--gold">${w.demo.eyebrow} · Tactile</p>
    <h2>Knit Studio</h2><p>${w.demo.says}</p>
    <a class="btn btn--gold" href="${r}demos/tactile/index.html">${w.demo.open} ${icon("arrow")}</a>
    <a class="source" href="${github}/tactile/tree/${revision}">${w.demo.source} · GPL-3.0-or-later</a></div>
    <img alt="${w.demo.alt}" width="928" height="594" src="${r}demos/tactile/stockings.png">
  </section>`;
  const lines = Array.from({ length: 28 }, (_, i) => {
    const y = 52 + i * 7.4;
    return `<path d="M-5 ${y} C 130 ${y - 10}, 146 ${320-i*9}, 260 ${170-i*3} S 412 ${i*11-82}, 565 ${y+8}" />`;
  });
  return `<section class="feature">
    <div><p class="eyebrow eyebrow--gold">${w.featured.eyebrow} · Rust</p>
    <h2>Contour</h2><p>${w.featured.says}</p>
    <a class="btn btn--gold" href="${github}/contour">${w.featured.open} ${icon("external")}</a></div>
    <svg viewBox="0 0 560 310" aria-hidden="true" fill="none" stroke="currentColor">${lines.join("")}</svg>
  </section>`;
}

export function projectsPage(stamp: Stamp, demo: boolean, l: Language = ENGLISH) {
  const w = l.words.projects;
  const list = groups.map(([group, projects], i) => `<section class="group" id="group-${i}">
    <h2>${escape(w.groups[group])}</h2>
    <div>${projects.map((project) => `<a href="${github}/${project.toLowerCase()}">
      <h3>${project} ${icon("external")}</h3><p>${escape(w.summaries[project])}</p></a>`).join("")}</div></section>`).join("");
  const index = groups.map(([group], i) => `<a href="#group-${i}">${escape(w.groups[group])}</a>`).join("");
  return shell({ file: PROJECTS_PAGE, body: "projects", title: `${w.title} · Tonewright`, description: w.description, at: "projects", styles: ["projects.css"], language: l }, stamp,
    `<div class="wrap"><header class="intro"><h1>${w.title}</h1><p>${w.description}</p></header>
    ${feature(demo, l)}
    <div class="collection"><nav aria-label="${w.categories}"><p class="eyebrow">${w.browse}</p>${index}
    <a href="${github}">${w.all} ${icon("external")}</a></nav><div>${list}</div></div>${support(stamp, w.supportLabel, w.support[0], w.support[1], l.words.site.support)}</div>`);
}
