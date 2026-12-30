import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One MDX file per article in src/content/articles. The file name is the URL: my-post.mdx → /articles/my-post
const articles = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    /** One-sentence italic subtitle; also the meta description and RSS summary. */
    dek: z.string(),
    /** Shown as the kicker and on the contents page. */
    topic: z.string(),
    date: z.coerce.date(),
    /** Drafts are shown by `pnpm dev` and left out of the build. */
    /** Articles with the same series name are linked in order of part. */
    series: z.object({ name: z.string(), part: z.number().int().positive() }).optional(),
    draft: z.boolean().default(false),
  }),
});

// Standalone pages: about.mdx → /about
const pages = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Drafts, and their menu links, are left out of the build. */
    draft: z.boolean().default(false),
  }),
});

// Yu-Gi-Oh! decklists in German, unlisted: blue-eyes.mdx → /yugioh/blue-eyes. Notes on the deck go in the body.
const yugioh = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/yugioh" }),
  schema: z.object({
    title: z.string(),
    /** One-sentence italic subtitle. */
    dek: z.string(),
    /** When the list was last changed. */
    date: z.coerce.date(),
    /** The deck as exported by a deck builder (YDK). After changing it, run `pnpm cards`. */
    ydk: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, pages, yugioh };
