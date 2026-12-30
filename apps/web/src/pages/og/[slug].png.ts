import type { APIRoute, GetStaticPaths } from "astro";
import { getArticles } from "../../lib/articles";
import { drawPreviewImage, type PreviewImage } from "../../lib/preview-image";

// One image per article, plus og/site.png for every other page.
export const getStaticPaths = (async () => [
  { params: { slug: "site" }, props: { kicker: "Essays and notes", title: "Sp3c1", text: "Software, design and the things in between." } },
  ...(await getArticles()).map(({ id, data }) => ({
    params: { slug: id },
    props: { kicker: data.topic, title: data.title, text: data.dek },
  })),
]) satisfies GetStaticPaths;

export const GET: APIRoute<PreviewImage> = async ({ props }) =>
  new Response(await drawPreviewImage(props), { headers: { "Content-Type": "image/png" } });
