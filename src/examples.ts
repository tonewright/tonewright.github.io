import type { Guide } from "./guides.ts";
import { ENGLISH } from "./languages.ts";

/** A guide for a test, `over` what the test is about. */
export const guide = (name: string, over: Partial<Guide> = {}): Guide =>
  ({ name, language: ENGLISH, kind: "how-to", title: name.toLowerCase(), summary: "", outdated: false, minutes: 1, html: "<p>Text</p>", contents: [], ...over });
