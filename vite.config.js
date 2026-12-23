import { resolve } from "node:path";
import { defineConfig } from "vite";
import { infoPages } from "./scripts/info.mjs";
import { article, directory, feed, infoPage, readPosts, renderIndex, sourceIndex } from "./scripts/site.mjs";

function sitePages() {
  const extras = {
    "/vehicles/": { render: (_, css) => directory(css), type: "text/html" },
    "/feed.xml": { render: feed, type: "application/rss+xml" },
    "/llms.txt": { render: sourceIndex, type: "text/plain" },
  };
  for (const page of infoPages) {
    extras[page.path] = { render: (_, css) => infoPage(page, css), type: "text/html" };
  }
  return {
    name: "pilotcompatible-pages",
    transformIndexHtml: {
      order: "pre",
      handler: html => renderIndex(html, readPosts()),
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url.split("?")[0];
        if (path === "/blog" || Object.hasOwn(extras, path + "/")) {
          res.writeHead(301, { Location: path + "/" }).end();
          return;
        }
        const extra = Object.hasOwn(extras, path) && extras[path];
        if (!extra && !/^\/blog\/[\w-]+\/?$/.test(path)) return next();
        const posts = readPosts();
        const post = posts.find(p => p.path === path.replace(/\/$/, ""));
        if (!extra && !post) return next();
        const css = "/src/styles.css";
        res.setHeader("Content-Type", (extra.type || "text/html") + "; charset=utf-8");
        res.end(extra ? extra.render(posts, css) : article(post, css));
      });
    },
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const css = Object.keys(bundle).find(name => name.endsWith(".css"));
        if (!css) throw new Error("Missing shared stylesheet");
        const posts = readPosts();
        for (const post of posts) {
          this.emitFile({ type: "asset", fileName: post.path.slice(1) + ".html", source: article(post, "/" + css) });
        }
        for (const [path, extra] of Object.entries(extras)) {
          const fileName = path.slice(1).replace(/\/$/, "/index.html");
          this.emitFile({ type: "asset", fileName, source: extra.render(posts, "/" + css) });
        }
      },
    },
  };
}

export default defineConfig({
  appType: "mpa",
  plugins: [sitePages()],
  build: {
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        blog: resolve(import.meta.dirname, "blog/index.html"),
      },
    },
  },
});
