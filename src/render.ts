import { ENGLISH, LANGUAGES } from "./languages.ts";
import { indexPage } from "./front.ts";
import { guidePage, guidesPage } from "./guide-pages.ts";
import { type Guide, page } from "./guides.ts";
import { licencesPage, type Notices, termsPage } from "./legal.ts";
import { newsPage } from "./news.ts";
import { projectsPage } from "./projects.ts";
import { GUIDES_PAGE, LICENCES_PAGE, NEWS_PAGE, NOT_FOUND, notFoundPage, PROJECTS_PAGE, type Released, type Stamp, TERMS_PAGE } from "./site.ts";

export interface Content {
  schema: 1;
  stamp: Stamp;
  news: Released[];
  licences: Notices[];
  terms: string;
}

/** Every page by its path: the snapshot's, and the guides, whose list holds the English ones first. */
export function render(data: Content, guides: Guide[], demo = false) {
  if (data.schema !== 1 || !data.terms?.trim()) throw Error("Expected product content v1");
  const stamp: Stamp = { ...data.stamp, guides: Object.fromEntries(LANGUAGES.filter((l) => l !== ENGLISH).map((l) => [l.folder, guides.filter((g) => g.language === l).map((g) => g.name)])) };
  if (stamp.site.toLowerCase() !== "tonewright/tonewright.github.io") throw Error("Unexpected destination");
  const pages = new Map([[NOT_FOUND, notFoundPage(stamp)]]);
  for (const l of LANGUAGES) {
    pages.set(l.folder + "index.html", indexPage(stamp, l));
    pages.set(l.folder + NEWS_PAGE, newsPage(data.news, stamp, l));
    pages.set(l.folder + TERMS_PAGE, termsPage(data.terms, stamp, l));
    pages.set(l.folder + LICENCES_PAGE, licencesPage(data.licences, stamp, l));
    pages.set(l.folder + PROJECTS_PAGE, projectsPage(stamp, demo, l));
    const own = new Map(guides.filter((g) => g.language === l).map((g) => [g.name, g]));
    if (!own.size) continue;
    const shown = guides.filter((g) => g.language === ENGLISH).map((g) => own.get(g.name) ?? g);
    pages.set(l.folder + GUIDES_PAGE, guidesPage(shown, stamp, l));
    for (const g of own.values()) {
      const file = l.folder + page(g.name);
      if (pages.has(file)) throw Error("Duplicate route " + file);
      pages.set(file, guidePage(g, shown, stamp));
    }
  }
  return pages;
}
