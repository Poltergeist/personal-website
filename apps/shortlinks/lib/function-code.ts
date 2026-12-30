/** CloudFront Functions reject code larger than this. */
export const MAX_CODE_BYTES = 10 * 1024;

/**
 * The CloudFront Function (runtime cloudfront-js-2.0) that answers every request.
 * The links are baked in: changing one means deploying again.
 * Known slug → 301, cached for an hour so a changed target takes effect soon.
 * Bare host or unknown slug → 302 to the fallback.
 */
export function functionCode(links: Record<string, string>, fallback: string): string {
  const code = `var LINKS = ${JSON.stringify(links)};
var FALLBACK = ${JSON.stringify(fallback)};

function handler(event) {
  var slug = event.request.uri.replace(/^\\/+|\\/+$/g, "").toLowerCase();
  var target = Object.prototype.hasOwnProperty.call(LINKS, slug) ? LINKS[slug] : null;
  return {
    statusCode: target ? 301 : 302,
    statusDescription: target ? "Moved Permanently" : "Found",
    headers: {
      location: { value: target || FALLBACK },
      "cache-control": { value: target ? "public, max-age=3600" : "no-store" },
    },
  };
}
`;
  const bytes = new TextEncoder().encode(code).length;
  if (bytes > MAX_CODE_BYTES) {
    throw new Error(`Short-link function is ${bytes} bytes; CloudFront allows ${MAX_CODE_BYTES}. Remove links.`);
  }
  return code;
}
