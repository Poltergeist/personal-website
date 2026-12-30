import { getCollection } from "astro:content";

/** Standalone pages such as About. Drafts are included only in development. */
export const getPages = () => getCollection("pages", ({ data }) => import.meta.env.DEV || !data.draft);
