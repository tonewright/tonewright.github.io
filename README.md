# Tonewright

The source for [tonewright.dev](https://tonewright.dev). It builds a static site with Overtone and
Timbre downloads, guides, release notes, legal notices, a directory of open source projects and
optional browser demos.

[Build locally](#build-locally) · [Contribute](CONTRIBUTING.md) · [How publishing works](MIGRATION.md) · [Notices](NOTICES.md)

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

## Where things live

| Path | Purpose |
| --- | --- |
| [src/render.ts](src/render.ts) | Assemble the pages from versioned product data. |
| [src/site.ts](src/site.ts) | Navigation, metadata, footer, canonical URLs and sitemap. |
| [src/guide-pages.ts](src/guide-pages.ts) | Guide grouping, topic navigation and article layout. |
| [src/projects.ts](src/projects.ts) | Curated project directory and featured demo. |
| [assets](assets) | Lumen tokens, site CSS, browser scripts, fonts and product imagery. |
| [build.ts](build.ts) | Assemble static files for Pages or local use. |
| [check.ts](check.ts) | Check required routes, public wording and local links. |

## Interactive previews

The regular build features Contour. To preview Knit Studio, unzip the reviewed Tactile release
in an empty directory after verifying [its checksum](studio.sha256). The directory should contain
`index.html`, `stockings.png` and six WebP maps. Build with an empty destination and serve over HTTP.

```sh
node build.ts content .local/with-demo .local/studio
node check.ts .local/with-demo
python -m http.server 8000 --bind 127.0.0.1 --directory .local/with-demo
```

The Projects page loads a screenshot. Opening the demo starts the simulation and loads just the
selected style. For local development, the third argument can also be the `target/Knit-Studio`
directory from a fitted Tactile web build. Keep all generated demo files out of the source tree.

## Licence

The site code is [GPL-3.0-or-later](LICENSE). See [notices](NOTICES.md) for assets and third-party material.
