import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { articleUrl, getArticles } from "../lib/articles";

export async function GET(context: APIContext) {
  const articles = await getArticles();
  return rss({
    title: "Sp3c1",
    description: "Essays and notes by Sp3c1.",
    site: context.site!,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.dek,
      pubDate: a.data.date,
      categories: [a.data.topic],
      link: articleUrl(a),
    })),
  });
}
