# How the site is built

## Source and product data

`main` owns layout, navigation, browser scripts, published media and checks. The independent
`overtone-content` branch supplies `content.json` and the guide images it references. Each snapshot
contains schema version 1, product versions, download links, rendered guides, release notes, terms
and licence totals. See [Content](../src/render.ts) for the contract.

Only trusted maintainers and the release publisher should edit this input. The publisher renders
guide and news HTML before export. The site validates the destination, file names and routes and
renders the supplied HTML. Use the product project for guide corrections. To add a topic or task
shortcut, edit [guide-pages.ts](../src/guide-pages.ts). Use stable guide slugs so reordering or adding
content preserves the links. Unassigned guides appear in More guides.

## Rendering and navigation

[build.ts](../build.ts) reads the snapshot and writes self-contained pages, a sitemap and the custom
domain file. The base build uses Node’s standard library. The [shared shell](../src/site.ts) stamps
CSS and script URLs with a digest of their contents. All articles and section IDs exist in the
generated HTML. The [search script](../assets/guides.js) filters these links locally and keeps the
query and topic in the URL when served over HTTP. The index remains readable without JavaScript.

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
