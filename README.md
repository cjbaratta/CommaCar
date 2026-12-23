# PilotCompatible

A lightweight static Vite app for finding US-market vehicles with comma.ai openpilot compatibility and jumping into pre-built marketplace searches.

## Requirements

- Node.js `^20.19.0 || >=22.12.0` to match Vite 7.

## Scripts

- `npm run dev` starts the local Vite server.
- `npm run build` regenerates the sitemap and creates the production build.
- `npm run build:sitemap` refreshes `public/sitemap.xml` with the home page, vehicle directory, information pages, canonical blog index, and every post in `posts/`.
- `npm run indexnow:submit` submits the current sitemap URLs to IndexNow after a production deploy.
- `npm test` runs the public-readiness regression tests.
- `npm run lint` checks JavaScript syntax and repository hygiene.
- `npm run format` trims trailing whitespace and ensures final newlines.
- `npm run build:data` regenerates compatibility data from a saved comma.ai vehicles HTML page at `/tmp/comma-vehicles.html`.

## Homepage and discovery

The Vite build renders the homepage guides, blog index, articles, and the complete US vehicle directory at `/vehicles/` as HTML. The interactive finder uses the same vehicle data. Each article has a canonical URL and section links. The build also creates `/feed.xml` and `/llms.txt`. No submission happens during a build.

The six information pages live in `pages/`. Their URLs, titles and descriptions in `scripts/info.mjs` also supply the navigation, sitemap and source index. These pages stay separate from the blog and RSS feed.

The three latest cards are selected by publication date. To add a model-specific recommendation, update `src/lib/guides.js` and its tests. The featured link prioritizes an empty result, a matching model, the EV filter, then a budget up to $20,000. Other searches show the used-car checklist.

Local development and builds read every Markdown file in `posts/`, including local drafts. For a release preview, build a copy containing only the intended articles, then run `npm exec -- vite preview --host 127.0.0.1` there.

## Advertising and privacy

Advertising is off. In `scripts/advertising.mjs`, `activeAds` is the single build-time setting for the homepage and blog index ad tags and the privacy page disclosure. Leave it at `null` until a network is approved and ready to serve ads. At launch, review the network’s actual data practices, consent setup and publisher ID, then select its configuration in the same release. For a different provider, supply its own tag and disclosure together.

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

Compatibility data comes from `https://comma.ai/vehicles`; the baseline data was generated on July 30, 2026. US-market additions were verified on December 11, 2026 against the chart last updated December 5, 2026.

### US-market coverage

The US review on December 22, 2026 used the [EPA test-car files](https://www.epa.gov/compliance-and-fuel-economy-data/data-cars-used-testing-fuel-economy) alongside US model information. Test files alone do not establish retail availability or openpilot compatibility. For example, the [2024 Ford Explorer order guide](https://www.fromtheroad.ford.com/content/dam/fordmediasite/us/en/library/2024/order-guides/2024_Ford_Explorer_Order_Guide.pdf) removes both retail hybrids.

Before adding a new model or variant, verify the US name, model years and hardware against the US manufacturer and comma.ai. Add the exact source label in `scripts/us-market.mjs` and constrain any mixed-market year ranges there. The importer only writes approved models and keeps the original source IDs and kit URLs. Check the diff for missing labels and hardware changes before releasing any regeneration.
