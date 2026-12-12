# PilotCompatible

A lightweight static Vite app for finding US-market vehicles with comma.ai openpilot compatibility and jumping into pre-built marketplace searches.

## Requirements

- Node.js `^20.19.0 || >=22.12.0` to match Vite 7.

## Scripts

- `npm run dev` starts the local Vite server.
- `npm run build` regenerates the sitemap and creates the production build.
- `npm run build:sitemap` refreshes `public/sitemap.xml` with the home page, canonical blog index, and every post in `posts/`.
- `npm run indexnow:submit` submits the current sitemap URLs to IndexNow after a production deploy.
- `npm test` runs the public-readiness regression tests.
- `npm run lint` checks JavaScript syntax and repository hygiene.
- `npm run format` trims trailing whitespace and ensures final newlines.
- `npm run build:data` regenerates compatibility data from a saved comma.ai vehicles HTML page at `/tmp/comma-vehicles.html`.

## Publishing a blog post

Save a new or updated article in `posts/`. From an up-to-date `main` branch, replace the example filename and run:

```sh
npm run publish:post -- posts/my-article.md
```

This **commits and pushes to GitHub**, which starts the Netlify production build. It tests a temporary copy of the committed site with only the selected post added or updated. It includes the generated sitemap when it changes. Other local drafts stay out of the release. If your working sitemap has unrelated edits, the command stops before replacing it.

Wait for the production deploy on [Netlify](https://app.netlify.com/projects/pilotcompatible/deploys) to match the printed GitHub commit. Check the live article, blog index and sitemap, then complete the IndexNow steps below. A direct upload can be overwritten by the next Git deployment. Always publish through GitHub.

## IndexNow

The IndexNow key file is published from `public/` so search engines can verify ownership of `https://www.pilotcompatible.com`.

After deploying a production build:

1. Confirm the key file is reachable at `https://www.pilotcompatible.com/67a6e289566a459f83636eb5efcf94ef.txt`.
2. Confirm the sitemap is reachable at `https://www.pilotcompatible.com/sitemap.xml`.
3. Run `npm run indexnow:submit` to submit every URL from `public/sitemap.xml`.

Compatibility data comes from `https://comma.ai/vehicles`; the baseline data was generated on July 30, 2026. US-market additions were verified on December 11, 2026 against the chart last updated December 5, 2026; existing entries were preserved.
