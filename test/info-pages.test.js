import { adNetwork, adsense } from "../scripts/advertising.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { infoPages } from "../scripts/info.mjs";
import { article, directory, infoPage, origin, readPosts, renderIndex, sourceIndex } from "../scripts/site.mjs";

const posts = readPosts();
const paths = ["/about/", "/contact/", "/methodology/", "/editorial-policy/", "/privacy/", "/terms/"];

test("information pages have canonical URLs, descriptive metadata and an active navigation link", () => {
  assert.deepEqual(infoPages.map(info => info.path), paths);
  const sources = sourceIndex(posts);
  for (const info of infoPages) {
    const html = infoPage(info, "/style.css");
    assert.ok(html.includes(`rel="canonical" href="${origin + info.path}"`));
    assert.ok(html.includes(`href="${info.path}" aria-current="page"`));
    assert.equal(html.match(/<h1>/g)?.length, 1);
    assert.match(html, /<h2 id="/);
    assert.ok(sources.includes(`(${origin + info.path})`));
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(schema.url, origin + info.path);
    assert.equal(schema["@type"], info.type ?? "WebPage");
    assert.equal(schema.description, info.description);
  }
});

function pageTemplates() {
  return [
    renderIndex(readFileSync("index.html", "utf8"), posts),
    renderIndex(readFileSync("blog/index.html", "utf8"), posts),
    article(posts[0], "/style.css"),
    directory("/style.css"),
    ...infoPages.map(info => infoPage(info, "/style.css")),
  ];
}

test("every page template loads and initializes Plausible once in the head", () => {
  for (const html of pageTemplates()) {
    const head = html.split("</head>")[0];
    assert.match(head, /<script async src="https:\/\/plausible\.io\/js\/pa-geHAR_KSLPc8Xhuu8yREf\.js">/);
    assert.match(head, /plausible\.init\(\)/);
    assert.equal(html.match(/plausible\.io\/js\//g)?.length, 1);
    assert.equal(html.match(/plausible\.init\(\)/g)?.length, 1);
  }
});

test("every page template serves all six footer links without JavaScript", () => {
  for (const html of pageTemplates()) {
    const footers = [...html.matchAll(/<footer class="site-footer">([\s\S]*?)<\/footer>/g)];
    assert.equal(footers.length, 1);
    for (const path of paths) assert.ok(footers[0][1].includes(`href="${path}"`), path);
  }
});

test("information pages identify the operator and offer a working email link", () => {
  for (const info of infoPages) {
    const html = infoPage(info, "/style.css");
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(schema.publisher["@type"], "Organization");
    assert.equal(schema.publisher.name, "Skyward Design");
    assert.equal(schema.publisher.address.addressCountry, "US");
    assert.doesNotMatch(html, /awaiting confirmation|local preview/i);
    if (info.path === "/contact/" || info.path === "/privacy/") {
      assert.match(html, /href="mailto:designskyward@gmail\.com"/);
    }
  }
});

test("ad tags and the privacy disclosure switch together at build time", () => {
  const privacy = infoPages.find(info => info.path === "/privacy/");
  const disabled = infoPage(privacy, "/style.css", null);
  assert.doesNotMatch(disabled, /advertising|adsense|myadcenter|partner-sites/i);
  assert.match(disabled, /Plausible Analytics/);
  assert.match(disabled, /Cloudflare/);
  assert.throws(() => adNetwork({ head: "<script></script>" }), /disclosure/);

  const other = adNetwork({ head: '<script src="/example.js"></script>', disclosure: "Example network" });
  for (const file of ["index.html", "blog/index.html"]) {
    const template = readFileSync(file, "utf8");
    assert.doesNotMatch(renderIndex(template, posts, null), /adsense|googlesyndication|ca-pub-/i);
    assert.ok(renderIndex(template, posts, adsense).includes(adsense.head));
    assert.ok(renderIndex(template, posts, other).includes(other.head));
  }
  const enabled = infoPage(privacy, "/style.css", adsense);
  assert.match(enabled, /Google AdSense/);
  assert.doesNotMatch(enabled, /googlesyndication/);
  const alternative = infoPage(privacy, "/style.css", other);
  assert.match(alternative, /Example network/);
  assert.doesNotMatch(alternative, /AdSense/);
});
