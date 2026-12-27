import { readdirSync, readFileSync } from "node:fs";
import matter from "gray-matter";
import { marked, Renderer } from "marked";
import { activeAds } from "./advertising.mjs";
import { infoPages } from "./info.mjs";
import { guides, guideLink, modelGuide } from "../src/lib/guides.js";
import { escapeHtml as h, slug } from "../src/lib/text.js";
import { usVehicles, displayYears, makes } from "../src/lib/vehicles.js";

export const origin = "https://www.pilotcompatible.com";
const publisher = {
  "@type": "Organization",
  "@id": origin + "/about/#skyward-design",
  name: "Skyward Design",
  url: origin + "/about/",
  address: { "@type": "PostalAddress", addressCountry: "US" },
};

export function readPosts() {
  const posts = readdirSync("posts").filter(name => name.endsWith(".md")).map(name => {
    const { data, content } = matter(readFileSync(`posts/${name}`, "utf8"));
    const id = name.slice(0, -3);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || id === "index" || !data.title || !content.trim()) {
      throw new Error(`Invalid article: ${name}`);
    }
    const date = new Date(data.date).toISOString();
    const displayDate = new Date(date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
    const description = data.description?.trim() || marked.lexer(content).find(t => t.type === "paragraph")?.text.slice(0, 160) || data.title;
    return { ...data, date, displayDate, description, content, path: `/blog/${id}` };
  });
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path));
}

const analytics = `<!-- Privacy-friendly analytics by Plausible -->
    <script async src="https://plausible.io/js/pa-geHAR_KSLPc8Xhuu8yREf.js"></script>
    <script>
      window.plausible = window.plausible || function () {
        (plausible.q = plausible.q || []).push(arguments);
      };
      plausible.init = plausible.init || function (options) {
        plausible.o = options || {};
      };
      plausible.init();
    </script>`;

function metadata(schema) {
  const json = JSON.stringify({ "@context": "https://schema.org", publisher, ...schema }).replaceAll("<", "\\u003c");
  return `<link rel="alternate" type="application/rss+xml" title="PilotCompatible" href="/feed.xml">
    <script type="application/ld+json">${json}</script>
    ${analytics}`;
}

function card(post, heading = "h2") {
  return `<article class="post-card">
    <a href="${post.path}" class="post-card-link">
      <div class="post-card-meta">
        <span class="post-category">${h(post.category || "Guide")}</span>
        <span class="post-reading-time">${h(post.readingTime)}</span>
      </div>
      <${heading} class="post-card-title">${h(post.title)}</${heading}>
      <p class="post-card-excerpt">${h(post.description)}</p>
      <div class="post-card-footer">
        <time datetime="${post.date}">${post.displayDate}</time>
        <span class="post-card-cta">Read more →</span>
      </div>
    </a>
  </article>`;
}

function infoLinks(items, current) {
  return items.map(({ path, label }) =>
    `<a href="${path}"${path === current ? ' aria-current="page"' : ""}>${h(label)}</a>`
  ).join("\n");
}

function footer(latest) {
  const links = [guides.checklist, guides.compatibility].map(([id, title]) =>
    `<a href="/blog/${id}">${h(title)}</a>`);
  if (latest) links.push(`<a href="${latest.path}">${h(latest.title)}</a>`);
  return `<footer class="site-footer">
    <div class="site-footer-inner">
      <div class="footer-brand">
        <a href="/" class="eyebrow">PilotCompatible</a>
        <p>Find US vehicles that support openpilot and check the equipment you need before you buy.</p>
        <p class="footer-copyright">Designed and operated by <a href="/about/">Skyward Design</a> in the United States.<br>&copy; ${new Date().getFullYear()} Skyward Design.</p>
      </div>
      <nav class="footer-nav" aria-label="Site map">
        <div class="footer-nav-group">
          <strong>Vehicles</strong>
          <a href="/">Vehicle finder</a>
          <a href="/vehicles/">All supported models</a>
          <a href="https://comma.ai/vehicles">comma.ai vehicles</a>
        </div>
        <div class="footer-nav-group">
          <strong>Guides &amp; Blog</strong>
          <a href="/blog/">All articles</a>
          ${links.join("")}
          <a href="/feed.xml">RSS feed</a>
        </div>
        <div class="footer-nav-group">
          <strong>About the site</strong>
          ${infoLinks(infoPages, null)}
        </div>
      </nav>
    </div>
  </footer>`;
}

export function infoPage(info, css, ads = activeAds) {
  const content = readFileSync(new URL(`../pages${info.path.slice(0, -1)}.md`, import.meta.url), "utf8");
  const disclosure = info.path === "/privacy/" && ads ? `\n\n## Advertising\n\n${ads.disclosure}` : "";
  const body = `<nav class="info-nav" aria-label="About the site">
      <span class="eyebrow">About the site</span>
      ${infoLinks(infoPages, info.path)}
    </nav>
    <article class="info-article"${info.type === "AboutPage" ? ' id="skyward-design"' : ""}>
      <header>
        <h1>${h(info.title)}</h1>
      </header>
      <div class="post-body">${markdown(content + disclosure)}</div>
    </article>`;
  const schema = { "@type": info.type ?? "WebPage", name: info.title };
  if (info.type === "AboutPage") schema.about = { "@id": publisher["@id"] };
  return page(info, schema, body, css, "info-layout");
}

export function renderIndex(html, posts, ads = activeAds) {
  if (ads) html = html.replace("</head>", () => ads.head + "</head>");
  html = html.replace("<!--site-footer-->", () => footer(posts[0]));
  if (html.includes("<!--articles-->")) {
    const schema = { "@type": "Blog", name: "PilotCompatible", url: origin + "/blog/",
      blogPost: posts.map(p => ({ "@type": "BlogPosting", headline: p.title, url: origin + p.path })) };
    return html.replace("<!--articles-->", () => posts.map(p => card(p)).join(""))
      .replace("</head>", () => metadata(schema) + "</head>");
  }
  return html.replaceAll("<!--count-->", String(usVehicles.length))
    .replace("<!--guide-->", () => guideLink(guides.checklist, true))
    .replace("<!--latest-->", () => posts.slice(0, 3).map(p => card(p, "h3")).join(""))
    .replace("</head>", () => metadata({ "@type": "WebSite", name: "PilotCompatible", url: origin + "/" }) + "</head>");
}

function page({ title, description, path }, schema, body, css, layout = "") {
  const url = origin + path;
  const isPost = schema["@type"] === "BlogPosting";
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${h(title)} — PilotCompatible</title>
    <meta name="description" content="${h(description)}">
    <link rel="canonical" href="${url}">
    <meta property="og:url" content="${url}">
    <meta property="og:type" content="${isPost ? "article" : "website"}">
    <meta property="og:title" content="${h(title)}">
    <meta property="og:description" content="${h(description)}">
    <link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png">
    <link rel="stylesheet" href="${css}">
    ${metadata({ ...schema, url, description, inLanguage: "en-US" })}
  </head>
  <body>
    <header class="blog-site-header">
      <a href="/" class="blog-site-logo"><span class="eyebrow">PilotCompatible</span></a>
      <nav class="blog-nav" aria-label="Site navigation"><a href="/blog/">Guides &amp; Blog</a></nav>
    </header>
    <main class="blog-main ${layout}">${body}</main>
    ${footer()}
  </body>
</html>`;
}

function markdown(content) {
  const ids = new Set();
  const offset = /^# /m.test(content) ? 1 : 0;
  const renderer = new Renderer();
  renderer.heading = function ({ depth, text, tokens }) {
    const level = Math.min(6, depth + offset);
    const base = slug(text) || "section";
    let id = base;
    for (let n = 2; ids.has(id); n++) id = base + "-" + n;
    ids.add(id);
    return `<h${level} id="${id}">${this.parser.parseInline(tokens)} <a class="permalink" aria-label="Link to ${h(text)}" href="#${id}">#</a></h${level}>`;
  };
  return marked.parse(content, { renderer });
}

export function article(post, css) {
  const body = markdown(post.content);
  return page(post, {
    "@type": "BlogPosting", headline: post.title, datePublished: post.date,
    mainEntityOfPage: origin + post.path, articleSection: post.category,
  }, `<article class="post-article">
    <header class="post-header">
      <span class="post-category">${h(post.category || "Guide")}</span>
      <h1>${h(post.title)}</h1>
      <div class="post-byline"><time datetime="${post.date}">${post.displayDate}</time>
        <span class="post-reading-time">${h(post.readingTime)}</span>
      </div>
    </header>
    <div class="post-body">${body}</div>
  </article>`, css);
}

export function directory(css) {
  const title = "openpilot compatibility by make and model";
  const description = "Browse vehicles by model year, trim requirements and comma harness. Follow a model link to its entry in the vehicle finder.";
  const clean = text => h(text.replace(/ +([.,])/g, "$1"));
  const sections = makes.map(make => {
    const vehicles = usVehicles.filter(v => v.make === make)
      .sort((a, b) => a.model.localeCompare(b.model) || a.years[0] - b.years[0]);
    const rows = vehicles.map(v => {
      const guide = modelGuide(v);
      return `<tr id="${h(v.id)}"><th scope="row">
        <a href="/?make=${encodeURIComponent(make)}&amp;q=${encodeURIComponent(v.model)}">${h(v.model)}</a>
        <a class="permalink" href="#${h(v.id)}" aria-label="Link to ${h(make)} ${h(v.model)} ${h(displayYears(v))}">#</a>
        </th><td>${h(displayYears(v))}</td>
        <td>${clean(v.requirement)} ${clean(v.note)}
          <details><summary>Driving features</summary>${clean(v.capability)}</details>
          ${guide ? guideLink(guide) : ""}</td>
        <td>${h(v.harness)}</td></tr>`;
    });
    return `<section id="${slug(make)}"><h2>${h(make)}</h2>
      <table><thead><tr><th>Model</th><th>Years</th><th>Trim and equipment</th><th>Harness</th></tr></thead>
      <tbody>${rows.join("")}</tbody></table></section>`;
  });
  return page({ title, description, path: "/vehicles/" }, { "@type": "CollectionPage", name: title },
    `<div class="blog-hero"><span class="eyebrow">Vehicle directory</span><h1>${title}</h1><p>${description}</p></div>
    <div class="post-body"><p>These ${usVehicles.length} US-market entries come from our <a href="/">vehicle finder</a>.
    Check the exact model year and equipment against the
    <a href="https://comma.ai/vehicles">comma.ai vehicle chart</a> before buying.</p>
    <p><a href="/methodology/">How we check compatibility</a> · <a href="/contact/">Report a correction</a></p>
    <nav aria-label="Jump to make">${makes.map(make => `<a href="#${slug(make)}">${h(make)}</a>`).join("")}</nav>
    ${sections.join("")}</div>`, css, "directory");
}

export function feed(posts) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>PilotCompatible</title><link>${origin}/blog/</link>
<description>openpilot buying guides, installation guides and news</description>
${posts.map(p => `<item><title>${h(p.title)}</title><link>${origin + p.path}</link>
<guid>${origin + p.path}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate>
<description>${h(p.description)}</description></item>`).join("\n")}
</channel></rss>`;
}

export function sourceIndex(posts) {
  return `# PilotCompatible

> US-market openpilot vehicle finder and guides designed and operated by Skyward Design. Verify current vehicle support at https://comma.ai/vehicles.

## Reference

- [Vehicle finder](${origin}/)
- [Compatibility by make and model](${origin}/vehicles/): Model years, trim requirements, harnesses and source links.
- [Blog](${origin}/blog/)
- [RSS feed](${origin}/feed.xml)

## About PilotCompatible

${infoPages.map(info => `- [${info.title}](${origin + info.path}): ${info.description}`).join("\n")}

## Articles

${posts.map(p => `- [${p.title}](${origin + p.path}): ${p.date.slice(0, 10)}. ${p.description}`).join("\n")}
`;
}
