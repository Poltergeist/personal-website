import { links } from "./links.ts";

/** The host the short links are served from. */
export const host = "go.sp3c1.com";

/** Where the bare host and unknown slugs go. */
export const fallback = "https://www.sp3c1.com/";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Checks a list of short links and returns it unchanged.
 * Throws on a bad slug or a non-https address, so a typo fails the check and the deploy.
 */
export function validate(list: Record<string, string>): Record<string, string> {
  for (const [slug, address] of Object.entries(list)) {
    if (!SLUG.test(slug)) {
      throw new Error(`@site/links: slug "${slug}" may only use a-z, 0-9 and single hyphens`);
    }
    if (!URL.canParse(address) || new URL(address).protocol !== "https:") {
      throw new Error(`@site/links: "${slug}" must point to an https:// address, got "${address}"`);
    }
  }
  return list;
}

/** The checked short links. */
export function shortLinks(): Record<string, string> {
  return validate(links);
}
