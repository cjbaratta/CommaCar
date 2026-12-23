import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { article, directory, feed, origin, readPosts, renderIndex, sourceIndex } from "../scripts/site.mjs";
import { featuredGuide, guides } from "../src/lib/guides.js";
import { filterVehicles, usVehicles } from "../src/lib/vehicles.js";

const posts = readPosts();
const paths = new Set(posts.map(p => p.path));

function schema(html) {
  return JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
}

test("featured guides use the actual matches, with a buying checklist as fallback", () => {
  const defaults = {
    query: "", make: "All", bodyStyle: "Any", alcFilters: [], accFilters: [], supportFilters: [],
  };
  for (const [filters, expected] of [
    [{}, guides.checklist],
    [{ query: "ID.4", evOnly: true }, guides.id4],
    [{ query: "VW ID4" }, guides.id4],
    [{ query: "Corolla" }, guides.corolla],
    [{ query: "Corolla", make: "Volkswagen" }, guides.compatibility],
    [{ evOnly: true }, guides.electric],
    [{ maxPrice: "20000" }, guides.budget],
    [{ maxPrice: "30000" }, guides.checklist],
  ]) {
    const state = { ...defaults, ...filters };
    assert.equal(featuredGuide(state, filterVehicles(state)), expected);
  }
  for (const [id] of Object.values(guides)) assert.ok(paths.has("/blog/" + id), id);
});

test("home, blog and discovery files link to the same articles without client rendering", () => {
  const home = renderIndex(readFileSync("index.html", "utf8"), posts);
  const blog = renderIndex(readFileSync("blog/index.html", "utf8"), posts);
  const newest = [...home.matchAll(/href="([^"]+)" class="post-card-link"/g)].map(m => m[1]);
  assert.deepEqual(newest, posts.slice(0, 3).map(p => p.path));
  assert.ok(home.includes('href="/vehicles/"'));
  assert.ok(home.includes('href="/blog/' + guides.checklist[0] + '"'));
  assert.equal(schema(blog).blogPost.length, posts.length);
  const rss = feed(posts);
  const sources = sourceIndex(posts);
  for (const post of posts) {
    assert.ok(blog.includes('href="' + post.path + '"'));
    assert.ok(rss.includes("<link>" + origin + post.path + "</link>"));
    assert.ok(sources.includes("](" + origin + post.path + ")"));
  }
});

test("each article has readable content, one main heading, metadata and unique section links", () => {
  for (const post of posts) {
    const html = article(post, "/style.css");
    const data = schema(html);
    assert.equal(data.url, origin + post.path);
    assert.equal(data.headline, post.title);
    assert.equal(data.datePublished, post.date);
    assert.ok(html.includes('rel="canonical" href="' + data.url + '"'));
    assert.equal(html.match(/<h1\b/g)?.length, 1, post.path);
    assert.match(html, /class="post-body">[\s\S]+<\/div>/);
    const ids = [...html.matchAll(/<h\d id="([^"]+)"/g)].map(m => m[1]);
    assert.equal(ids.length, new Set(ids).size);
    for (const id of ids) assert.ok(html.includes('href="#' + id + '"'));
  }
});

test("directory renders the full finder data with a unique anchor per entry", () => {
  const html = directory("/style.css");
  const ids = [...html.matchAll(/<tr id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, usVehicles.length);
  assert.deepEqual(new Set(ids), new Set(usVehicles.map(v => v.id)));
  assert.equal(new Set(ids).size, ids.length);
});
