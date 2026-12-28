# Working on the website

Read [README](README.md), [Contributing](CONTRIBUTING.md) and [Publishing](MIGRATION.md).
Preserve other local changes. Base contributions on `main` and submit a pull request. Treat the product snapshot as generated input.
Use Node for the renderer. Keep runtime dependencies out of browser pages. Preserve old URLs, guide headings, navigation, keyboard
access, source credits and notices. Exercise the project catalogue both with and without a demo when
changing it. Read [the guides' rules](guides/README.md) before writing or changing a guide, and hold one about something
unreleased in an open pull request. Check `git status` and the staged paths. Keep generated output and local previews untracked.

Publishing and changes to Pages, release settings or domain configuration require explicit approval.


Use `npm ci --ignore-scripts` and `npm run check` for the repository checks. Run the
[build and browser checks](CONTRIBUTING.md#checks) and inspect the affected views. Preserve
the stable `Website checks` job name in [CI](.github/workflows/check.yml).

Keep the data branch separate. Change product content in its source project and let the release
publisher regenerate the snapshot. Never commit generated pages, demo binaries, local paths or
fitted source files. Preserve the release digest and source revision together.
