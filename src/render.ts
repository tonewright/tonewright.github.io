import { LANGUAGES } from "./languages.ts";
import { indexPage } from "./front.ts";
import { guidePage, guidesPage } from "./guide-pages.ts";
import { anchored, type Guide, page } from "./guides.ts";
import { licencesPage, type Notices, termsPage } from "./legal.ts";
import { newsPage } from "./news.ts";
import { projectsPage } from "./projects.ts";
import { GUIDES_PAGE, LICENCES_PAGE, NEWS_PAGE, NOT_FOUND, notFoundPage, PROJECTS_PAGE, type Released, type Stamp, TERMS_PAGE } from "./site.ts";

export interface Content {
  schema: 1;
  stamp: Stamp;
  guides: Guide[];
  images: string[];
  news: Released[];
  licences: Notices[];
  terms: string;
}

export function render(data: Content, demo = false) {
  if (data.schema !== 1 || !data.guides?.length || !data.terms?.trim()) throw Error("Expected product content v1");
  const { guides, stamp } = data;
  if (stamp.domain !== "tonewright.dev" || stamp.site.toLowerCase() !== "tonewright/tonewright.github.io")
    throw Error("Unexpected destination");
  if (data.images.some(name => !/^[\w-]+\.(webp|png|jpe?g)$/.test(name))) throw Error("Invalid guide image");
  for (const g of guides) {
    if (!/^[A-Z0-9-]+$/.test(g.name) || !Array.isArray(g.steps) || !g.html?.trim()) throw Error("Invalid guide");
  }
  const pages = new Map([
    [GUIDES_PAGE, guidesPage(guides, stamp)],
    [NOT_FOUND, notFoundPage(stamp)],
  ]);
  for (const l of LANGUAGES) {
    pages.set(l.folder + "index.html", indexPage(guides, stamp, l));
    pages.set(l.folder + NEWS_PAGE, newsPage(data.news, stamp, l));
    pages.set(l.folder + TERMS_PAGE, termsPage(data.terms, stamp, l));
    pages.set(l.folder + LICENCES_PAGE, licencesPage(data.licences, stamp, l));
    pages.set(l.folder + PROJECTS_PAGE, projectsPage(stamp, demo, l));
  }
  for (const g of guides) {
    const { html, contents } = anchored(g.html);
    const file = page(g.name);
    if (pages.has(file)) throw Error("Duplicate route " + file);
    pages.set(file, guidePage(g, html, contents, guides, stamp));
  }
  return pages;
}
