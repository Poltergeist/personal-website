// OKLCH palette generation + WCAG contrast, no dependencies.

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
export type Step = (typeof STEPS)[number];

// Lightness curves modelled on Tailwind v4's own palettes.
const NEUTRAL_L = [0.985, 0.967, 0.922, 0.87, 0.708, 0.556, 0.439, 0.371, 0.269, 0.205, 0.145];
const ACCENT_L = [0.975, 0.94, 0.89, 0.81, 0.71, 0.63, 0.555, 0.49, 0.42, 0.37, 0.27];
// Chroma peaks in the middle of the scale, tapering at both ends.
const CHROMA_CURVE = [0.18, 0.32, 0.55, 0.8, 0.95, 1, 1, 0.92, 0.8, 0.68, 0.5];

type RGB = [number, number, number];

function oklchToLinear(L: number, C: number, H: number): RGB {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const inGamut = (c: RGB) => c.every((v) => v >= -1e-4 && v <= 1 + 1e-4);

/** Reduce chroma until the colour fits sRGB (keeps L and H stable). */
export function fitChroma(L: number, C: number, H: number): number {
  if (inGamut(oklchToLinear(L, C, H))) return C;
  let lo = 0;
  let hi = C;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut(oklchToLinear(L, mid, H))) lo = mid;
    else hi = mid;
  }
  return lo;
}

export interface Color {
  l: number;
  c: number;
  h: number;
  css: string;
  hex: string;
  lum: number;
}

const enc = (v: number) => {
  const x = Math.min(1, Math.max(0, v));
  return x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
};

export function makeColor(l: number, c: number, h: number): Color {
  const cc = fitChroma(l, c, h);
  const lin = oklchToLinear(l, cc, h).map((v) => Math.min(1, Math.max(0, v))) as RGB;
  const hex =
    "#" +
    lin
      .map((v) => Math.round(enc(v) * 255).toString(16).padStart(2, "0"))
      .join("");
  const r = (n: number, d: number) => Number(n.toFixed(d));
  return {
    l,
    c: cc,
    h,
    css: `oklch(${r(l * 100, 1)}% ${r(cc, 3)} ${r(h, 1)})`,
    hex,
    lum: 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2],
  };
}

export type Scale = Record<Step, Color>;

export function makeScale(hue: number, chroma: number, kind: "neutral" | "accent"): Scale {
  const Ls = kind === "neutral" ? NEUTRAL_L : ACCENT_L;
  const out = {} as Scale;
  STEPS.forEach((s, i) => {
    out[s] = makeColor(Ls[i], chroma * CHROMA_CURVE[i], hue);
  });
  return out;
}

export function contrast(a: Color, b: Color) {
  const [hi, lo] = a.lum > b.lum ? [a.lum, b.lum] : [b.lum, a.lum];
  return (hi + 0.05) / (lo + 0.05);
}

export const WHITE = makeColor(1, 0, 0);
