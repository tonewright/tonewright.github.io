# Contributing to overtone.tools

Start with the [local build](README.md#build-locally) and [architecture](docs/ARCHITECTURE.md).
Create a topic branch from `main` and open a pull request targeting `main`. Check the target
explicitly while the default branch still contains the legacy site.

- Use the [website issue forms](https://github.com/tonewright/tonewright.github.io/issues/new/choose)
  for navigation, layout, accessibility or demo loading problems.
- Correct a guide in [guides/en](guides/en) by [its rules](guides/README.md), or open an issue about it.
- Send product problems to the [Overtone tracker](https://github.com/tonewright/overtone-releases/issues).
- Report sensitive issues through the [security policy](SECURITY.md). Follow the [code of conduct](https://github.com/tonewright/.github/blob/main/CODE_OF_CONDUCT.md).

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

## Translate a guide

You need only a browser and a GitHub account.

1. Open the guide in [guides/en](guides/en) and press **Copy raw file** above its text. A short one that rarely changes is a good first one:
   [Getting started](guides/en/GETTING-STARTED.md), [Coming from WWMI](guides/en/FROM-WWMI.md) or
   [Add your mods](guides/en/ADD-MODS.md).
2. Create a file with the same name in your language's folder: `guides/de/`, `es/`, `ja/`, `ko/`, `uk/` or `zh/`. In
   GitHub, use **Add file → Create new file** and type the path.
3. Paste the text. Keep the lines between the two `---` at the top, and translate the `summary:` one, the title and the
   rest.
4. Keep every heading in its place, and every link, picture address, command and file name as it is. Links to sections work
   in your language too. Use the words Timbre shows in your language for its buttons, or its English ones if it does not
   have your language.
5. Propose the change as a pull request. If it is your first one, the check starts once a maintainer lets it.
6. The check then fails with a line to add, `from:` and a code, which says which English text you translated. Read it on
   the pull request's **Files changed** tab. Edit your file there and put the line on its own under the first `---`.

Once it is merged, the guide is on the site in your language. When the English changes later, your translation stays
up with a note, and the check's log says so. Translate what changed, then put the new code after `from:`.

To add a language the site does not have, see [below](#translate-the-site).

## Translate the site

Machine translation drafted every language but English, and no native speaker has reviewed them.
Corrections are welcome. Edit the language's file in [src/words](src/words) and keep Timbre's own
words for its screens and controls. Write no pronoun for a character and no game's name.

- **Change a text.** Change it in [en.ts](src/words/en.ts) and in every other language in the same pull request.
- **Change the terms.** Translate the new paragraphs at the end of each language's file, then set
  `TERMS_TRANSLATED` in [languages.ts](src/languages.ts) to `termsDigest` of the snapshot's terms.
- **Add a language.** Copy a file of `src/words`, translate it and add its row to `LANGUAGES`.

## Review

In the pull request, name the visitor task and list the affected URLs. Describe any checks you could
not run.

Preserve existing paths, guide heading IDs and download links. Test small screens and keyboard-only
navigation. Include desktop and mobile renders for layout changes. Use Lumen colours and local assets.
Keep tracking, third-party page requests and generated bundles out of contributions. New projects
should have public source, a task description and a static fallback for any interactive demo.
Document media permissions and upstream licences in [Notices](NOTICES.md).

Published site changes are coordinated separately. Follow [Publishing](MIGRATION.md) for a cutover
or rollback.
