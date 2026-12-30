// @ts-check
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// The deploy workflow sets these from GitHub Pages (e.g. https://poltergeist.github.io + /personal-website).
// Locally, and once sp3c1.com is the Pages domain, the site lives at the root.
const site = process.env.SITE_URL || "https://sp3c1.com";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  integrations: [react(), mdx(), sitemap()],
  markdown: {
    // Code colours come from the --astro-code-* variables in @site/tokens
    shikiConfig: { theme: "css-variables" },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
