// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const SITE_URL = "https://jeremie-kerouanton.com";

// Open links to other sites in a new tab; links within the blog stay put.
function externalLinksInNewTab() {
  const walk = (node) => {
    if (node.type === "element" && node.tagName === "a") {
      const href = String(node.properties?.href ?? "");
      if (/^https?:\/\//.test(href) && !href.startsWith(SITE_URL)) {
        node.properties.target = "_blank";
        node.properties.rel = ["noopener", "noreferrer"];
      }
    }
    node.children?.forEach(walk);
  };
  return walk;
}

// https://astro.build
export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  markdown: {
    rehypePlugins: [externalLinksInNewTab],
    shikiConfig: {
      theme: "one-dark-pro",
    },
  },
});
