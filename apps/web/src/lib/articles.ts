import { url } from "./url";
import { getCollection, type CollectionEntry } from "astro:content";

export type Article = CollectionEntry<"articles">;

/** Published articles, newest first. Drafts are included only in development. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection("articles", ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Groups articles by year, newest year first. Expects newest-first input. */
export function byYear(articles: Article[]): Array<[number, Article[]]> {
  const groups = new Map<number, Article[]>();
  for (const a of articles) {
    const year = a.data.date.getUTCFullYear();
    groups.set(year, [...(groups.get(year) ?? []), a]);
  }
  return [...groups];
}

const WORDS_PER_MINUTE = 230;

/** Reading time in minutes, from the MDX source (code and markup count a little; close enough). */
export function readingTime(article: Article): number {
  const words = (article.body ?? "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export const articleUrl = (article: Article) => url(`articles/${article.id}/`);
