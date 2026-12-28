# Publishing overtone.tools

## Ownership

The organization Pages repository owns the website source on `main`. The separate `overtone-content`
branch holds an approved product snapshot. Each release exports the guides, terms, current downloads,
licence totals and annotated news, commits just the data and referenced images and sends the
`overtone-content` repository dispatch. The website always checks out its own code and the data branch.
It ignores event payloads. Contributors can build a copy without access to the release system.

Content format 1 consists of `content.json` and `images/`. The shape is defined by
[Content](src/render.ts). Guide names are stable uppercase slugs. Keep old paths, heading IDs and
canonical URLs. An ungrouped guide appears in More guides until assigned to a topic. The producer
renders trusted guide Markdown and release notes before export. Only trusted publishers may update
this branch. Never treat arbitrary uploaded HTML as a snapshot.

Build jobs have read access and run on pull requests, pushes to main, manual runs and repository
dispatch. Only the separate Pages job may deploy. A successful build writes the content commit to
`overtone-revision.txt`. The release system waits for that exact public revision before updating its
old redirects and announcing the release. Redelivering an unchanged snapshot requests a rebuild.
If a later revision supersedes a pending one, inspect both runs before retrying the latest release.

## Source checks

[Check Tonewright](.github/workflows/check.yml) runs a job named `Website checks` on every
pull request to `main` and on pushes to that branch. Keep this status required on
`refs/heads/main`. Select the GitHub Actions app as its source and require an up-to-date branch.
The explicit ref matters while `gh-pages` is still the default. Keep the product snapshot and
legacy publisher outside the source check rule. Verify both render modes before deployment.
Set the Pages environment's allowed branch to `main` before enabling publication.

## First cutover

The source and snapshot branches can be reviewed while the old website remains live.
Keep release automation paused across the switch. Until explicitly approved, leave Pages on its
existing `gh-pages` source and keep both repository variables unset.

1. Save the current published branch tip and check the custom domain. Compare the seed snapshot with
   the current live output again if another release has landed. Review all seven files in the initial
   content commit. For initial setup, publish the data branch first and then the source branch. Keep `gh-pages` intact.
2. Set the default branch to `main`. Run **Check Tonewright** manually with `PUBLISH_SITE` unset.
   Check the test results and routes. Confirm the source and content branches reject forced pushes.
   Restrict direct content writes to the release publisher and maintainers. Permit the existing
   release publisher to append content and send repository dispatches with Contents write.
3. Switch the Pages publishing source to GitHub Actions. Retain the verified custom domain,
   HTTPS and DNS. Limit the `github-pages` environment to `main`. Set `PUBLISH_SITE=true` and run the
   workflow manually. Verify the served domain, revision marker, homepage, downloads, guides, project
   directory, news, terms, licences, sitemap, old redirects and a missing route.
4. Activate the coordinated producer change and run a guides-only publication. Verify a new revision
   reaches the site before resuming releases. The old producer must never write the new source branch.
5. Leave `KNIT_STUDIO` unset until the source at [tactile.rev](tactile.rev) and the approved
   `Knit-Studio.zip` asset on Tactile's [v0.1.0 release](https://github.com/tonewright/tactile/releases/tag/v0.1.0) are publicly accessible.
   Confirm the archive matches [studio.sha256](studio.sha256) and check the source link, licence,
   poster and three styles. Set `KNIT_STUDIO=true` and rebuild. Verify a hard pull, cuff roll and
   release in a WebGL 2 browser. Disabling the variable restores Contour on the next build.
   For an update, change the release tag in the workflow, source revision and archive digest together.

## Moving the domain

[CNAME](CNAME) names the site's address, whatever domain the snapshot was exported with. With Actions as
the publishing source, GitHub serves the domain set in the Pages settings and ignores the file, so change both.

1. Verify the new domain in the organization's Pages settings. Keep the old one verified.
2. In the new domain's DNS, point the root's A and AAAA records at
   [GitHub Pages' addresses](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
   and `www` at `tonewright.github.io`, all DNS only, so GitHub can issue the certificate. Wait until they resolve.
3. Prepare the redirect in Cloudflare, turned off: the old domain's root and `www`, just those two hosts, to the
   same path on the new domain with a 302, keeping the query string. The release publisher waits for
   `overtone-revision.txt` with a query. Leave `dl.tonewright.dev` alone: released copies of Timbre download from it.
4. Pause releases. The old domain serves nothing between the next two steps, and a release would fail waiting for it.
5. Merge the change of `CNAME`, wait for its deployment, then set the new domain in the Pages settings straight away.
   Turn on Enforce HTTPS once the certificate is issued. Pages may show certificate errors until then.
6. Proxy the old domain's root and `www` through Cloudflare and turn on the redirect.
7. Check the homepage, a guide, a translated page, a missing route, the sitemap and the revision marker on the
   new domain, and the same paths through the old one. Then make the redirect a 301, land the change of `domain` in
   Overtone's `release.toml` and resume releases.

Keep the old domain registered. To go back, pause releases, set the old domain in the Pages settings, turn off the
redirect, make its records DNS only and revert the changes of `CNAME` and of `domain` in `release.toml`. Browsers
remember a 301, which is why it comes last.

## Rollback

Pause the publisher. Disable `PUBLISH_SITE` and wait for or cancel outstanding deployments. Switch
Pages back to `gh-pages` at the saved revision and check the domain. Restore the coordinated producer
before resuming its legacy publishing flow. The source and data branches can stay in place.
For a content-only regression, revert the offending data change in a new commit, then trigger a fresh
site build. Avoid rewriting history.

See GitHub's [Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
and [repository dispatch reference](https://docs.github.com/en/rest/repos/repos#create-a-repository-dispatch-event).
