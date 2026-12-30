// @ts-check
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { transformerMetaHighlight, transformerNotationDiff, transformerNotationHighlight } from "@shikijs/transformers";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// The deploy workflow sets these from GitHub Pages (e.g. https://poltergeist.github.io + /personal-website).
// Locally, and once sp3c1.com is the Pages domain, the site lives at the root.
const site = process.env.SITE_URL || "https://sp3c1.com";
const base = process.env.BASE_PATH || "/";

/**
 * Passes title="file.ts" from a code fence on to <CodeBlock>.
 * @type {ReturnType<typeof transformerNotationDiff>}
 */
const fenceTitle = {
  name: "fence-title",
  pre(node) {
    const title = this.options.meta?.__raw?.match(/title="([^"]*)"/)?.[1];
    if (title) node.properties["data-title"] = title;
  },
};

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  // Decklists are unlisted: reachable only by their address
  integrations: [react(), mdx(), sitemap({ filter: (page) => !page.includes("/yugioh/") })],
  markdown: {
    // Code colours come from the --astro-code-* variables in @site/tokens
    shikiConfig: {
      theme: "css-variables",
      // ```ts title="file.ts" {2,4-5}   or  // [!code highlight], // [!code ++], // [!code --]
      transformers: [fenceTitle, transformerMetaHighlight(), transformerNotationHighlight(), transformerNotationDiff()],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
