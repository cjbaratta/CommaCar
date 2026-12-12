# Publishing PilotCompatible blog posts

For a request to publish a new or revised article, use the GitHub publishing workflow in README.md. Drafts and previews stay local until publication is requested.

1. Save the article in `posts/<slug>.md` and review its content and frontmatter. Check the working tree for unrelated work.
2. Run `npm run publish:post -- posts/<slug>.md` from `main`. It tests the selected article, commits it with any sitemap change, and pushes to `cjbaratta/CommaCar`. Never publish a local build directly to Netlify. If a step fails, preserve the changes and resolve the failure before publishing.
3. Verify GitHub and the ready Netlify production deployment both reference the pushed commit. Confirm the article, blog index and sitemap on https://www.pilotcompatible.com, then follow the README's IndexNow steps. Report any incomplete step accurately.

For a multi-file release that needs supporting assets, use the same checks and GitHub-first sequence with an explicitly reviewed set of files. Never include unrelated edits or other drafts.
