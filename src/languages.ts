import { de, deTerms } from "./words/de.ts";
import { en, type Words } from "./words/en.ts";
import { es, esTerms } from "./words/es.ts";
import { ja, jaTerms } from "./words/ja.ts";
import { ko, koTerms } from "./words/ko.ts";
import { uk, ukTerms } from "./words/uk.ts";
import { zh, zhTerms } from "./words/zh.ts";

/** A language the site is in: its tag, the folder its pages are in with its slash, its own name, its text, and its
 * terms, the heading first and then each paragraph. English is at the root, and its terms are the snapshot's. */
export interface Language {
  tag: string;
  folder: string;
  name: string;
  words: Words;
  terms: string[];
}

export const ENGLISH: Language = { tag: "en", folder: "", name: "English", words: en, terms: [] };

/** Every language of the site, in the menu's order. */
export const LANGUAGES: Language[] = [
  ENGLISH,
  { tag: "zh-Hans", folder: "zh/", name: "简体中文", words: zh, terms: zhTerms },
  { tag: "ja", folder: "ja/", name: "日本語", words: ja, terms: jaTerms },
  { tag: "ko", folder: "ko/", name: "한국어", words: ko, terms: koTerms },
  { tag: "de", folder: "de/", name: "Deutsch", words: de, terms: deTerms },
  { tag: "es", folder: "es/", name: "Español", words: es, terms: esTerms },
  { tag: "uk", folder: "uk/", name: "Українська", words: uk, terms: ukTerms },
];

/** The digest of the English terms the other languages' were translated from, as `termsDigest` reads them. */
export const TERMS_TRANSLATED = "5aa0a00ccaa6fb20";
