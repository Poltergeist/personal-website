// Curated Google Fonts catalogue for the wizard previews.
// min/max = supported weight range, ital = has true italics.
export type FontCategory = "serif" | "sans" | "display" | "mono";

export interface FontDef {
  family: string;
  category: FontCategory;
  min: number;
  max: number;
  ital: boolean;
  fallback: string;
  note: string;
  /** Static (non-variable) font: exact weights available. */
  weights?: number[];
}

const SERIF = 'ui-serif, Georgia, Cambria, "Times New Roman", serif';
const SANS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

const f = (
  family: string,
  category: FontCategory,
  min: number,
  max: number,
  ital: boolean,
  note: string,
  weights?: number[],
): FontDef => ({
  family,
  category,
  min,
  max,
  ital,
  fallback: category === "mono" ? MONO : category === "sans" ? SANS : SERIF,
  note,
  weights,
});

export const FONTS: FontDef[] = [
  // Serif — long-form reading
  f("Source Serif 4", "serif", 200, 900, true, "Calm, sturdy, made for screens"),
  f("Newsreader", "serif", 200, 800, true, "Editorial, has optical sizes"),
  f("Literata", "serif", 200, 900, true, "Designed for e-books"),
  f("Lora", "serif", 400, 700, true, "Soft, calligraphic warmth"),
  f("EB Garamond", "serif", 400, 800, true, "Classic book face, small x-height"),
  f("Crimson Pro", "serif", 200, 900, true, "Old-style, elegant"),
  f("Spectral", "serif", 200, 800, true, "Thin, refined, screen-first", [200, 300, 400, 500, 600, 700, 800]),
  f("Merriweather", "serif", 300, 900, true, "Large x-height, very legible"),
  f("IBM Plex Serif", "serif", 100, 700, true, "Engineered, pairs with Plex Sans/Mono", [300, 400, 500, 600, 700]),
  // Sans
  f("Inter", "sans", 100, 900, true, "Neutral UI workhorse"),
  f("IBM Plex Sans", "sans", 100, 700, true, "Technical with character"),
  f("Public Sans", "sans", 100, 900, true, "Plain, honest, government-grade"),
  f("Work Sans", "sans", 100, 900, true, "Friendly grotesque"),
  f("DM Sans", "sans", 100, 1000, true, "Geometric, low contrast"),
  f("Figtree", "sans", 300, 900, true, "Clean, slightly playful"),
  f("Instrument Sans", "sans", 400, 700, true, "Crisp contemporary grotesque"),
  f("Atkinson Hyperlegible", "sans", 400, 700, true, "Maximum legibility", [400, 700]),
  f("Manrope", "sans", 200, 800, false, "Modern, semi-condensed"),
  f("Geist", "sans", 100, 900, true, "Swiss-ish, developer vibe"),
  f("Onest", "sans", 100, 900, false, "Warm geometric"),
  f("Space Grotesk", "sans", 300, 700, false, "Quirky, techy headings"),
  // Display — headings only
  f("Fraunces", "display", 100, 900, true, "Soft 'wonky' old-style display"),
  f("Playfair Display", "display", 400, 900, true, "High-contrast, magazine"),
  f("Instrument Serif", "display", 400, 400, true, "Condensed, elegant, single weight"),
  f("DM Serif Display", "display", 400, 400, true, "Bold contrast, single weight"),
  f("Young Serif", "display", 400, 400, false, "Chunky, friendly, single weight"),
  f("Bricolage Grotesque", "display", 200, 800, false, "Expressive grotesque"),
  f("Syne", "display", 400, 800, false, "Wide, artsy"),
  // Mono
  f("JetBrains Mono", "mono", 100, 800, true, "Tall x-height, ligatures"),
  f("IBM Plex Mono", "mono", 100, 700, true, "Pairs with Plex family", [300, 400, 500, 600, 700]),
  f("Fira Code", "mono", 300, 700, false, "Popular, ligatures"),
  f("Geist Mono", "mono", 100, 900, true, "Pairs with Geist"),
  f("Source Code Pro", "mono", 200, 900, true, "Adobe classic"),
  f("Red Hat Mono", "mono", 300, 700, true, "Rounded, approachable"),
  f("Martian Mono", "mono", 100, 800, false, "Wide, distinctive"),
  f("Space Mono", "mono", 400, 700, true, "Retro, quirky", [400, 700]),
];

export const fontByFamily = (family: string) =>
  FONTS.find((x) => x.family === family) ?? FONTS[0];

export const stack = (family: string) => {
  const d = fontByFamily(family);
  return `"${d.family}", ${d.fallback}`;
};

export const WEIGHT_OPTIONS = [300, 400, 500, 600, 700, 800, 900];

export const weightsFor = (family: string) => {
  const d = fontByFamily(family);
  if (d.weights) return d.weights.filter((w) => WEIGHT_OPTIONS.includes(w));
  return WEIGHT_OPTIONS.filter((w) => w >= d.min && w <= d.max);
};

/** Google Fonts CSS2 URL requesting the full weight range (variable when possible). */
export function googleUrl(family: string) {
  const d = fontByFamily(family);
  const name = d.family.replace(/ /g, "+");
  if (d.weights) {
    const tuples = d.ital
      ? [...d.weights.map((w) => `0,${w}`), ...d.weights.map((w) => `1,${w}`)]
      : d.weights.map(String);
    const axis = d.ital ? "ital,wght@" : "wght@";
    return `https://fonts.googleapis.com/css2?family=${name}:${axis}${tuples.join(";")}&display=swap`;
  }
  const range = d.min === d.max ? `${d.min}` : `${d.min}..${d.max}`;
  const axis = d.ital ? `ital,wght@0,${range};1,${range}` : `wght@${range}`;
  return `https://fonts.googleapis.com/css2?family=${name}:${axis}&display=swap`;
}
