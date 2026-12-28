# Source and media

The site renderer, tests and styles originated in Tonewright’s Overtone release tools.
Site source is licensed under GPL-3.0-or-later. The published site at revision `064f3b7` supplied
the media, font files, browser scripts and styles used for the migration.

[assets/lumen.css](assets/lumen.css) is the unmodified
[Lumen v0.13.0 stylesheet](https://github.com/tonewright/lumen/blob/0314bb44b8f84205d0acfbd8bfe041a4c8b885db/styles/tokens.css),
copyright 2026 stringwright, GPL-3.0-or-later. Update it with the matching Tactile token snapshot.
The Outfit fonts are distributed under their [SIL Open Font Licence](assets/fonts/OFL.txt).

The code licence does not grant rights to the Tonewright brand, game artwork, characters or mods
depicted in product images. The website credits the featured mods by Ceeji. Preserve those credits.
Product terms and third-party notices accompany the releases and are linked from the site.

The optional Knit Studio release includes Tonewright's reconstructed legs, original stockings,
material maps and a screenshot approved for distribution in the web demo. The Projects page links
to the corresponding Tactile source and code licence. Keep the original authoring files outside
this repository.

The [cup mark](assets/ko-fi.png) is [Ko-fi’s official image](https://storage.ko-fi.com/cdn/cup-border.png)
used to [promote Tonewright’s Ko-fi page](https://help.ko-fi.com/hc/en-us/articles/360007169493-Can-I-use-the-Ko-fi-logo-to-promote-my-page).

GitHub’s mark comes from [Octicons](https://github.com/primer/octicons), copyright 2026 GitHub Inc.,
under the [MIT licence](assets/octicons-LICENSE.txt).

The optional mobile build uses [Sharp](https://github.com/lovell/sharp) and its platform-specific
dependencies at build time. The [tool lockfile](tools/studio/package-lock.json) records the exact
versions. TypeScript, Node types and Playwright Core are development tools. Visitors receive only
the static assets and the selected demo files.
