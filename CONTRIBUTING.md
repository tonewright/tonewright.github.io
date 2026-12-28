# Contributing to Tonewright

Start with the [local build](README.md#build-locally). Keep the site useful on a phone, with a keyboard
and over slow connections. Use the existing Lumen colours and system fonts. Keep analytics, tracking
and third-party requests out of page loads.

- Change templates and assets on `main`. Keep released URLs, guide heading IDs and old download links stable.
- Suggest corrections to product content through the [product issue tracker](https://github.com/tonewright/overtone-releases/issues).
  Release automation regenerates `overtone-content`.
- Add a public library to the appropriate group in [projects.ts](src/projects.ts). Describe the task
  it does and check its public link. Each demo needs a static fallback and a documented asset source.
- Run `npm test`, `npm run build` and `node check.ts dist`. Check small and wide layouts. Include
  screenshots with layout changes. Keep models, bundled demos and private source files out of contributions.
- Report sensitive issues through GitHub's private reporting feature if available. Otherwise request
  a private contact from a maintainer without disclosing details in a public issue.
