/**
 * A path inside the site, with the base path in front: url("rss.xml") → "/personal-website/rss.xml".
 * Use for every internal link, so the site works both at a sub-path and at the root of a domain.
 */
export function url(path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  return `${base}/${path.replace(/^\/+/, "")}`;
}
