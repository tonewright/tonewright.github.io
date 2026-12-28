# Contributing to tonewright.dev

Start with the [local build](README.md#build-locally) and [architecture](docs/ARCHITECTURE.md).
Create a topic branch from `main` and open a pull request targeting `main`. Check the target
explicitly while the default branch still contains the legacy site.

- Use the [website issue forms](https://github.com/tonewright/tonewright.github.io/issues/new/choose)
  for navigation, layout, accessibility or demo loading problems.
- Send product and guide corrections to the [Overtone tracker](https://github.com/tonewright/overtone-releases/issues).
  Its release process regenerates the snapshot.
- Report sensitive issues through the [security policy](SECURITY.md). Follow the [code of conduct](CODE_OF_CONDUCT.md).

## Checks

With Node.js 22.18 or newer, Git, npm and Chrome installed, run the following from the source checkout
after [getting the snapshot](README.md#build-locally).

```sh
npm ci --ignore-scripts
npm run check
npm run build
node check.ts dist
npm run test:browser -- dist
```

Stage newly added files before checking the source inventory. The checks cover TypeScript, repository
paths, local documentation links, browser scripts and tests. The browser check uses an installed
Chrome offline. For demo changes, [build the fitted variant](README.md#interactive-previews) and run
`npm run test:browser -- .local/with-demo` too. Check the demo over HTTP with a grab, release, roll,
hard pull and reset. The required **Website checks** job runs on every pull request to `main`.

## Translations

Machine translation drafted every language but English, and no native speaker has reviewed them.
Corrections are welcome. Edit the language's file in [src/words](src/words) and keep Timbre's own
words for its screens and controls. Write no pronoun for a character and no game's name.

- **Change a text.** Change it in [en.ts](src/words/en.ts) and in every other language in the same pull request.
- **Change the terms.** Translate the new paragraphs at the end of each language's file, then set
  `TERMS_TRANSLATED` in [languages.ts](src/languages.ts) to `termsDigest` of the snapshot's terms.
- **Add a language.** Copy a file of `src/words`, translate it and add its row to `LANGUAGES`.

## Review

Preserve existing paths, guide heading IDs and download links. Test small screens and keyboard-only
navigation. Include desktop and mobile renders for layout changes. Use Lumen colours and local assets.
Keep tracking, third-party page requests and generated bundles out of contributions. New projects
should have public source, a task description and a static fallback for any interactive demo.
Document media permissions and upstream licences in [Notices](NOTICES.md).

Published site changes are coordinated separately. Follow [Publishing](MIGRATION.md) for a cutover
or rollback.
