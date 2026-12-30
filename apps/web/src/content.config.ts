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
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
