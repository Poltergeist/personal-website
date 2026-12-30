import tokens from "@site/tokens/tokens.json";

const files = import.meta.glob<string>("../../../../packages/tokens/fonts/*-normal-latin.woff2", {
  query: "?url",
  import: "default",
  eager: true,
});

const slug = (family: string) => family.toLowerCase().replaceAll(" ", "-");

/** The heading and body fonts every page shows first, following the families chosen in the wizard. */
export const preloadFonts = [tokens.decisions.fonts.heading, tokens.decisions.fonts.body].flatMap((family) =>
  Object.entries(files)
    .filter(([path]) => path.includes(`/${slug(family)}-`))
    .map(([, url]) => url),
);
