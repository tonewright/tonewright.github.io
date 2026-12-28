# How the site is built

## Source and product data

`main` owns the guides, layout, navigation, browser scripts, published media and checks. The independent
`overtone-content` branch supplies `content.json`. Each snapshot contains schema version 1, product
versions, download links, release notes, terms and licence totals. See [Content](../src/render.ts) for
the contract. A snapshot of an older release also holds guides, which the build does not read.

Only trusted maintainers and the release publisher should edit this input. The publisher renders the
news HTML before export. The site validates the destination and routes and renders the supplied HTML.

## Guides

A guide is a Markdown file in [guides](../guides/README.md), English in `en/` and each translation in its
language's folder. [library.ts](../src/library.ts) reads them, holds them to their rules and points their
links at the site's pages. [markdown.ts](../src/markdown.ts) has GitHub render them, which leaves out
scripts and other unsafe HTML, so a contributed guide cannot carry any. Merging a guide publishes it,
with no release. To add a topic or task shortcut, edit [guide-pages.ts](../src/guide-pages.ts). Use stable
file names so reordering or adding content preserves the links. Unassigned guides appear in More guides.

A translation's `from` is the digest of the English file it was made from. While that is the English as
it is now, the translation must have the same headings and links, and its sections take the English
addresses, so a link to a section works in every language. When the English changes, the translation
stays up under a note that links the English, and the build prints a warning. A release or a change of
the English is never held up by one.

## Rendering and navigation

[build.ts](../build.ts) reads the snapshot and writes self-contained pages, a sitemap and the custom
domain file. The base build uses Node’s standard library. The [shared shell](../src/site.ts) stamps
CSS and script URLs with a digest of their contents. All articles and section IDs exist in the
generated HTML. The [search script](../assets/guides.js) filters these links locally and keeps the
query and topic in the URL when served over HTTP. The index remains readable without JavaScript.

## Languages

English pages are at the root and each other language's are in its folder, such as `/de/`, under the
same file names. The text of the release notes is only in English, and so is a guide nobody has
translated. A language has a guides' index once it has a guide, which lists the English one of each it
lacks. A link to a page there is only in English carries an `EN` mark, but for the header's on a phone,
where it does not fit. [languages.ts](../src/languages.ts) lists the languages and [src/words](../src/words)
holds their text. [English](../src/words/en.ts) is the source: a language missing one of its strings
does not compile. Each translated page names the others with `hreflang`, and the menu in the header
links them. Nothing redirects a visitor by language.

The terms come with the snapshot, so their translations are tied to a digest of the English text.
When that text changes, the build prints a warning and every language shows the English terms until
the translations and `TERMS_TRANSLATED` are updated. A release is never held up by it.

## Optional demo

The [project directory](../src/projects.ts) always links to the public libraries. When the web
bundle is enabled, visitors load a poster first. Opening the demo starts Tactile in WebAssembly
workers. The site builds its pointing-device variants from the same verified release. The
[texture tool](../tools/studio/compact.mjs) averages packed channels independently so highlight
strength in the fourth channel cannot change the thread colour. Only the two lace maps get smaller
variants. The [trim adjustment](../tools/studio/trim.mjs) touches the fixed join in the render meshes
once during packaging. The original bundle and Tactile solver stay intact.

## Publication

The [workflow](../.github/workflows/check.yml) builds from a fresh checkout. Pull requests and
source pushes verify both variants. A product update dispatch reads the current data branch and
checks the configured variant. Only the publication job receives Pages permissions. The deployed
revision marker lets the publisher confirm the snapshot arrived before announcing the release.
See the [migration and rollback steps](../MIGRATION.md).
