<h1 align="center">Tonewright</h1>

<p align="center">Source for the guides, downloads and open source projects on <a href="https://overtone.tools">overtone.tools</a>.</p>

<p align="center">
  <a href="https://github.com/tonewright/tonewright.github.io/actions/workflows/check.yml?query=branch%3Amain"><img src="https://github.com/tonewright/tonewright.github.io/actions/workflows/check.yml/badge.svg?branch=main&amp;event=push" alt="Check Tonewright"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Node.js-22.18%2B-19705f?labelColor=161920" alt="Node.js 22.18 or newer"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-GPL--3.0--or--later-d9c08a?labelColor=161920" alt="GPL-3.0-or-later"></a>
</p>

<p align="center">
  <a href="#build-locally">Build locally</a> ·
  <a href="#interactive-previews">Knit Studio</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="CONTRIBUTING.md">Contribute</a> ·
  <a href="MIGRATION.md">Publishing</a>
</p>

This repository holds the [guides](guides/README.md) and builds a static site from them and the public
product snapshot. The guide index groups articles by topic and lets visitors search section headings.
The project directory features interactive demos that load when a visitor opens them. Every page but
the guides is also in Chinese, Japanese, Korean, German, Spanish and Ukrainian, and
[anyone can translate a guide](CONTRIBUTING.md#translate-a-guide).

## Build locally

Use Node.js 22.18 or newer, npm and Git. The build uses Node's standard library. The product content
is a separate public branch of the site repository. From the root of a `main` checkout, run

```sh
git clone --depth 1 --branch overtone-content https://github.com/tonewright/tonewright.github.io.git content
npm test
npm run build
node check.ts dist
```

Open `dist/index.html` or `dist/projects.html`. The generated `dist/` folder is disposable.
Update the product snapshot with `git -C content pull --ff-only`. The tests also run without a snapshot.

GitHub renders the guides during the build, which keeps the result in `.local/` and asks again only for
what changed. It takes 60 requests an hour without a token. If that runs out, set `GITHUB_TOKEN`, such as
from `gh auth token`.

## Where things live

| Path | Purpose |
| --- | --- |
| [guides](guides/README.md) | The guides, a folder a language, and the rules for writing one. |
| [src/library.ts](src/library.ts) | Read the guides, hold them to their rules and render them. |
| [src/render.ts](src/render.ts) | Assemble the pages from the guides and versioned product data. |
| [src/site.ts](src/site.ts) | Navigation, metadata, footer, canonical URLs and sitemap. |
| [src/languages.ts](src/languages.ts) | The languages the site is in, and the terms their translations were made from. |
| [src/words](src/words) | The site's own text, a file per language. |
| [src/guide-pages.ts](src/guide-pages.ts) | Guide grouping, topic navigation and article layout. |
| [src/projects.ts](src/projects.ts) | Curated project directory and featured demo. |
| [assets](assets) | Lumen tokens, site CSS, browser scripts, fonts and product imagery. |
| [build.ts](build.ts) | Assemble static files for Pages or local use. |
| [check.ts](check.ts) | Check required routes, public wording, local links and the sections they name. |

## Interactive previews

The regular build features Contour. To preview Knit Studio, unzip the [Knit Studio web build](https://github.com/tonewright/tactile/releases/download/v0.1.0/Knit-Studio.zip)
into `.local/studio` after verifying [its checksum](studio.sha256). The directory should contain
`index.html`, `stockings.png` and six WebP maps. Build with an empty destination and serve over HTTP.

```sh
npm ci --prefix tools/studio --ignore-scripts
node build.ts content .local/with-demo .local/studio --mobile
node check.ts .local/with-demo
python -m http.server 8000 --bind 127.0.0.1 --directory .local/with-demo
```

The Projects page loads a screenshot. Opening the demo starts the simulation and loads just the
selected style. For local development, the third argument can also be the `target/Knit-Studio`
directory from a fitted Tactile web build. Keep all generated demo files out of the source tree.

The optional `--mobile` build uses Sharp at build time to halve the initial lace map dimensions
for small touchscreens and data saver. Append `?quality=full` to the demo URL to request the original.
Omit the install command and flag for a full-resolution-only build. The release archive stays intact.

The site adds a return link and smooths a narrow strip of fixed ankle trim on the v0.1.0 render
meshes at build time. The solver, moving vertices and bindings stay unchanged. When replacing the
pair, review [the trim adjustment](tools/studio/trim.mjs) and remove it once the upstream asset
has a smooth join.

The guides index groups articles by stable filenames in [guide-pages.ts](src/guide-pages.ts).
Search covers titles, summaries, topics and section headings. Press `/` to focus the search field.
New articles stay available under More guides until assigned to a topic.

## Project

[Documentation](DECISIONS.md) · [Changelog](CHANGELOG.md) · [Checks](CONTRIBUTING.md#checks) ·
[Code of conduct](https://github.com/tonewright/.github/blob/main/CODE_OF_CONDUCT.md) · [Security](SECURITY.md)

## Licence

The site code is [GPL-3.0-or-later](LICENSE). See [notices](NOTICES.md) for assets and third-party material.
