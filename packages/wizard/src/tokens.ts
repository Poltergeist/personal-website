import { contrast, makeScale, STEPS, WHITE, type Color, type Scale, type Step } from "./color.ts";
import { fontByFamily, stack } from "./fonts.ts";

export type Shadow = "none" | "soft" | "crisp";
export type Easing = "standard" | "snappy" | "gentle";
export type Paper = "white" | "50" | "100";
export type Tone = "info" | "success" | "warning" | "danger";
export type SyntaxStyle = "colorful" | "accent" | "minimal";
export const TONES: Tone[] = ["info", "success", "warning", "danger"];

export interface WizardState {
  fonts: { heading: string; body: string; ui: string; mono: string };
  type: {
    base: number; // px
    ratio: number; // desktop modular scale
    mobileRatio: number; // small screens (fluid only)
    fluid: boolean;
    leading: number; // body line-height
    headingLeading: number;
    measure: number; // ch
    headingWeight: number;
    headingTracking: number; // em
    flow: number; // paragraph spacing, em
  };
  color: {
    neutralHue: number;
    neutralChroma: number;
    accentHue: number;
    accentChroma: number;
    paper: Paper;
    darkBg: 900 | 950;
    linkLight: Step;
    linkDark: Step;
    status: Record<Tone, number>; // hues
    statusChroma: number;
    syntax: SyntaxStyle;
  };
  shape: { radius: number; border: number; shadow: Shadow };
  motion: { duration: number; easing: Easing };
}

export interface Preset {
  name: string;
  blurb: string;
  state: WizardState;
}

const base: WizardState = {
  fonts: { heading: "Fraunces", body: "Newsreader", ui: "Inter", mono: "JetBrains Mono" },
  type: {
    base: 19,
    ratio: 1.25,
    mobileRatio: 1.2,
    fluid: true,
    leading: 1.65,
    headingLeading: 1.15,
    measure: 68,
    headingWeight: 600,
    headingTracking: -0.015,
    flow: 1.25,
  },
  color: {
    neutralHue: 70,
    neutralChroma: 0.012,
    accentHue: 40,
    accentChroma: 0.16,
    paper: "50",
    darkBg: 950,
    linkLight: 600,
    linkDark: 400,
    status: { info: 245, success: 150, warning: 75, danger: 25 },
    statusChroma: 0.14,
    syntax: "colorful",
  },
  shape: { radius: 4, border: 1, shadow: "none" },
  motion: { duration: 180, easing: "standard" },
};

const merge = (p: {
  fonts?: Partial<WizardState["fonts"]>;
  type?: Partial<WizardState["type"]>;
  color?: Partial<WizardState["color"]>;
  shape?: Partial<WizardState["shape"]>;
  motion?: Partial<WizardState["motion"]>;
}): WizardState => ({
  fonts: { ...base.fonts, ...p.fonts },
  type: { ...base.type, ...p.type },
  color: { ...base.color, ...p.color },
  shape: { ...base.shape, ...p.shape },
  motion: { ...base.motion, ...p.motion },
});

export const PRESETS: Preset[] = [
  {
    name: "Editorial",
    blurb: "Warm paper, expressive serif headings, magazine feel.",
    state: base,
  },
  {
    name: "Quiet minimal",
    blurb: "Sans headings over a calm serif body. Lets the words do the work.",
    state: merge({
      fonts: { heading: "Inter", body: "Source Serif 4", ui: "Inter", mono: "Geist Mono" },
      type: { base: 18, ratio: 1.2, headingWeight: 600, headingTracking: -0.025, leading: 1.7 },
      color: { neutralHue: 0, neutralChroma: 0, accentHue: 262, accentChroma: 0.13, paper: "white" },
      shape: { radius: 8, shadow: "soft" },
    }),
  },
  {
    name: "Technical notebook",
    blurb: "All-Plex, cool greys, built for code-heavy posts.",
    state: merge({
      fonts: { heading: "IBM Plex Sans", body: "IBM Plex Sans", ui: "IBM Plex Sans", mono: "IBM Plex Mono" },
      type: { base: 17, ratio: 1.2, headingWeight: 600, headingTracking: -0.01, leading: 1.6, measure: 72 },
      color: { neutralHue: 250, neutralChroma: 0.01, accentHue: 255, accentChroma: 0.18, paper: "white" },
      shape: { radius: 6, shadow: "soft" },
      motion: { duration: 140, easing: "snappy" },
    }),
  },
  {
    name: "Literary",
    blurb: "Book typography, generous size, a single-weight display serif.",
    state: merge({
      fonts: { heading: "Instrument Serif", body: "EB Garamond", ui: "Instrument Sans", mono: "IBM Plex Mono" },
      type: { base: 20, ratio: 1.333, mobileRatio: 1.25, headingWeight: 400, headingTracking: 0, leading: 1.6, measure: 64, headingLeading: 1.1 },
      color: { neutralHue: 80, neutralChroma: 0.018, accentHue: 22, accentChroma: 0.14, paper: "50", darkBg: 950 },
      shape: { radius: 2, shadow: "none" },
      motion: { duration: 240, easing: "gentle" },
    }),
  },
  {
    name: "Friendly",
    blurb: "Rounded, approachable, a little playful.",
    state: merge({
      fonts: { heading: "Bricolage Grotesque", body: "Figtree", ui: "Figtree", mono: "Red Hat Mono" },
      type: { base: 18, ratio: 1.25, headingWeight: 700, headingTracking: -0.02, leading: 1.65 },
      color: { neutralHue: 110, neutralChroma: 0.008, accentHue: 185, accentChroma: 0.12, paper: "white", linkLight: 700 },
      shape: { radius: 14, shadow: "soft" },
      motion: { duration: 200, easing: "standard" },
    }),
  },
  {
    name: "Brutalist",
    blurb: "Hard edges, offset shadows, loud accent.",
    state: merge({
      fonts: { heading: "Syne", body: "Work Sans", ui: "Work Sans", mono: "Space Mono" },
      type: { base: 18, ratio: 1.333, mobileRatio: 1.2, headingWeight: 800, headingTracking: -0.03, leading: 1.6, headingLeading: 1.05 },
      color: { neutralHue: 0, neutralChroma: 0, accentHue: 340, accentChroma: 0.22, paper: "white" },
      shape: { radius: 0, border: 2, shadow: "crisp" },
      motion: { duration: 100, easing: "snappy" },
    }),
  },
];

export const DEFAULT_STATE = base;

/** Fill any missing fields (older saves, partial JSON) with defaults so nothing downstream crashes. */
export function normalize(input: unknown): WizardState {
  const s = (input && typeof input === "object" ? input : {}) as Partial<WizardState>;
  const color = (s.color ?? {}) as Partial<WizardState["color"]>;
  return {
    fonts: { ...base.fonts, ...s.fonts },
    type: { ...base.type, ...s.type },
    color: { ...base.color, ...color, status: { ...base.color.status, ...color.status } },
    shape: { ...base.shape, ...s.shape },
    motion: { ...base.motion, ...s.motion },
  };
}

/* ------------------------------------------------------------------ */
/* Derived values                                                      */
/* ------------------------------------------------------------------ */

export interface Semantic {
  paper: Color;
  surface: Color;
  ink: Color;
  muted: Color;
  line: Color;
  primary: Color;
  primaryFg: Color;
  primarySoft: Color;
}

export const SYNTAX_KEYS = [
  "foreground",
  "background",
  "token-keyword",
  "token-string",
  "token-string-expression",
  "token-function",
  "token-constant",
  "token-parameter",
  "token-comment",
  "token-punctuation",
  "token-link",
] as const;
export type SyntaxKey = (typeof SYNTAX_KEYS)[number];

export interface Extras {
  status: Record<Tone, { fg: Color; soft: Color }>;
  highlight: Color;
  code: Record<SyntaxKey, Color>;
}

export interface Derived {
  neutral: Scale;
  accent: Scale;
  status: Record<Tone, Scale>;
  light: Semantic;
  dark: Semantic;
  lightX: Extras;
  darkX: Extras;
}

/** Walk the scale from `start` (darker in light mode, lighter in dark mode) until text is readable on `bg`. */
function readable(scale: Scale, bg: Color, start: Step, mode: "light" | "dark", min = 4.5): Color {
  const dir = mode === "light" ? 1 : -1;
  for (let i = STEPS.indexOf(start); i >= 0 && i < STEPS.length; i += dir) {
    if (contrast(scale[STEPS[i]], bg) >= min) return scale[STEPS[i]];
  }
  return scale[mode === "light" ? 950 : 50];
}

function extras(
  s: WizardState,
  mode: "light" | "dark",
  m: Semantic,
  accent: Scale,
  status: Record<Tone, Scale>,
): Extras {
  const light = mode === "light";
  const st = {} as Extras["status"];
  for (const t of TONES) {
    const soft = status[t][light ? 100 : 950];
    st[t] = { soft, fg: readable(status[t], soft, light ? 600 : 400, mode) };
  }
  const tok = (scale: Scale) => readable(scale, m.surface, light ? 700 : 300, mode);
  const acc = tok(accent);
  const style = s.color.syntax;
  const subtleAccent = makeScale(s.color.accentHue, s.color.accentChroma * 0.45, "accent");
  const code: Record<SyntaxKey, Color> = {
    foreground: m.ink,
    background: m.surface,
    "token-keyword": style === "minimal" ? m.ink : acc,
    "token-string": style === "colorful" ? tok(status.success) : style === "accent" ? tok(subtleAccent) : acc,
    "token-string-expression": style === "colorful" ? tok(status.success) : style === "accent" ? tok(subtleAccent) : acc,
    "token-function": style === "colorful" ? tok(status.info) : m.ink,
    "token-constant": style === "colorful" ? tok(status.warning) : style === "accent" ? acc : m.ink,
    "token-parameter": style === "colorful" ? tok(status.danger) : m.ink,
    "token-comment": m.muted,
    "token-punctuation": m.muted,
    "token-link": style === "colorful" ? tok(status.info) : acc,
  };
  return { status: st, highlight: status.warning[light ? 200 : 800], code };
}

const bestOn = (bg: Color, a: Color, b: Color) => (contrast(bg, a) >= contrast(bg, b) ? a : b);

export function derive(s: WizardState): Derived {
  const n = makeScale(s.color.neutralHue, s.color.neutralChroma, "neutral");
  const a = makeScale(s.color.accentHue, s.color.accentChroma, "accent");
  const paperL = s.color.paper === "white" ? WHITE : s.color.paper === "50" ? n[50] : n[100];
  const surfaceL = s.color.paper === "white" ? n[50] : s.color.paper === "50" ? n[100] : n[200];
  const lightPrimary = a[s.color.linkLight];
  const darkPrimary = a[s.color.linkDark];
  const deep = s.color.darkBg === 950;
  const status = Object.fromEntries(
    TONES.map((t) => [t, makeScale(s.color.status[t], s.color.statusChroma, "accent")]),
  ) as Record<Tone, Scale>;
  const light: Semantic = {
      paper: paperL,
      surface: surfaceL,
      ink: n[900],
      muted: n[600],
      line: s.color.paper === "100" ? n[300] : n[200],
      primary: lightPrimary,
      primaryFg: bestOn(lightPrimary, WHITE, n[950]),
      primarySoft: a[100],
  };
  const dark: Semantic = {
      paper: deep ? n[950] : n[900],
      surface: deep ? n[900] : n[800],
      ink: n[100],
      muted: n[400],
      line: deep ? n[800] : n[700],
      primary: darkPrimary,
      primaryFg: bestOn(darkPrimary, n[950], WHITE),
      primarySoft: a[950],
  };
  return {
    neutral: n,
    accent: a,
    status,
    light,
    dark,
    lightX: extras(s, "light", light, a, status),
    darkX: extras(s, "dark", dark, a, status),
  };
}

export const TYPE_STEPS = [
  ["xs", -2],
  ["sm", -1],
  ["base", 0],
  ["lg", 1],
  ["xl", 2],
  ["2xl", 3],
  ["3xl", 4],
  ["4xl", 5],
  ["5xl", 6],
] as const;

export interface TypeStep {
  name: string;
  n: number;
  min: number; // rem
  max: number; // rem
  lh: number;
}

const r3 = (x: number) => Number(x.toFixed(3));

export function typeScale(t: WizardState["type"]): TypeStep[] {
  const b = t.base / 16;
  return TYPE_STEPS.map(([name, n]) => {
    const max = b * t.ratio ** n;
    const min = t.fluid && n >= 2 ? b * t.mobileRatio ** n : max;
    const lh =
      n <= 1 ? t.leading : n === 2 ? (t.leading + t.headingLeading) / 2 : t.headingLeading;
    return { name, n, min: r3(min), max: r3(max), lh: r3(lh) };
  });
}

/** CSS font-size value; `unit` is vw for real pages, cqi inside the preview frame. */
export function sizeValue(step: TypeStep, unit: "vw" | "cqi" = "vw") {
  if (step.min === step.max) return `${step.max}rem`;
  // Interpolate between 360px and 1200px viewport widths.
  const minPx = step.min * 16;
  const maxPx = step.max * 16;
  const slope = (maxPx - minPx) / (1200 - 360);
  const intercept = (minPx - slope * 360) / 16;
  return `clamp(${step.min}rem, ${r3(intercept)}rem + ${r3(slope * 100)}${unit}, ${step.max}rem)`;
}

export const EASINGS: Record<Easing, string> = {
  standard: "cubic-bezier(0.2, 0, 0, 1)",
  snappy: "cubic-bezier(0.3, 0, 0, 1.15)",
  gentle: "cubic-bezier(0.4, 0, 0.2, 1)",
};

export function radii(r: number) {
  const px = (x: number) => (x === 0 ? "0" : `${r3(x / 16)}rem`);
  return { xs: px(r * 0.5), sm: px(r * 0.75), md: px(r), lg: px(r * 1.5), xl: px(r * 2), "2xl": px(r * 3) };
}

export function shadows(kind: Shadow) {
  if (kind === "none") {
    const none = "0 0 #0000";
    return { sm: none, md: none, lg: none };
  }
  if (kind === "crisp") {
    return {
      sm: "2px 2px 0 0 var(--ink)",
      md: "4px 4px 0 0 var(--ink)",
      lg: "6px 6px 0 0 var(--ink)",
    };
  }
  return {
    sm: "0 1px 2px 0 oklch(0% 0 0 / 0.06)",
    md: "0 4px 12px -2px oklch(0% 0 0 / 0.08), 0 2px 4px -2px oklch(0% 0 0 / 0.06)",
    lg: "0 18px 40px -12px oklch(0% 0 0 / 0.18), 0 4px 10px -4px oklch(0% 0 0 / 0.06)",
  };
}

export const semanticVars = (m: Semantic) => ({
  "--paper": m.paper.css,
  "--surface": m.surface.css,
  "--ink": m.ink.css,
  "--muted": m.muted.css,
  "--line": m.line.css,
  "--primary": m.primary.css,
  "--primary-fg": m.primaryFg.css,
  "--primary-soft": m.primarySoft.css,
});

export const extraVars = (x: Extras) => {
  const v: Record<string, string> = {};
  for (const t of TONES) {
    v[`--${t}`] = x.status[t].fg.css;
    v[`--${t}-soft`] = x.status[t].soft.css;
  }
  v["--highlight"] = x.highlight.css;
  for (const k of SYNTAX_KEYS) v[`--astro-code-${k}`] = x.code[k].css;
  return v;
};

/** Every runtime custom property for one colour mode. */
export const modeVars = (d: Derived, mode: "light" | "dark") =>
  mode === "light"
    ? { ...semanticVars(d.light), ...extraVars(d.lightX) }
    : { ...semanticVars(d.dark), ...extraVars(d.darkX) };

const block = (vars: Record<string, string>, indent: string) =>
  Object.entries(vars)
    .map(([k, v]) => `${indent}${k}: ${v};`)
    .join("\n");

/* ------------------------------------------------------------------ */
/* Export                                                              */
/* ------------------------------------------------------------------ */

export function generateCss(s: WizardState): string {
  const d = derive(s);
  const scale = typeScale(s.type);
  const rad = radii(s.shape.radius);
  const sh = shadows(s.shape.shadow);

  const theme: string[] = [];
  theme.push("  /* Fonts */");
  theme.push(`  --font-heading: ${stack(s.fonts.heading)};`);
  theme.push(`  --font-body: ${stack(s.fonts.body)};`);
  theme.push(`  --font-ui: ${stack(s.fonts.ui)};`);
  theme.push(`  --font-mono: ${stack(s.fonts.mono)};`);
  theme.push("");
  theme.push(`  /* Type scale: base ${s.type.base}px, ratio ${s.type.ratio}${s.type.fluid ? ` (fluid from ${s.type.mobileRatio} at 360px)` : ""} */`);
  for (const step of scale) {
    theme.push(`  --text-${step.name}: ${sizeValue(step)};`);
    theme.push(`  --text-${step.name}--line-height: ${step.lh};`);
  }
  theme.push(`  --leading-body: ${s.type.leading};`);
  theme.push(`  --leading-heading: ${s.type.headingLeading};`);
  theme.push(`  --tracking-heading: ${s.type.headingTracking}em;`);
  theme.push(`  --container-measure: ${s.type.measure}ch;`);
  theme.push("");
  // Palettes go in a `static` block so every step stays available as a CSS variable,
  // even when no utility class uses it (islands, inline styles, Ladle swatches).
  const palettes: string[] = [];
  for (const [step, c] of Object.entries(d.neutral)) palettes.push(`  --color-neutral-${step}: ${c.css};`);
  for (const [step, c] of Object.entries(d.accent)) palettes.push(`  --color-accent-${step}: ${c.css};`);
  theme.push("  /* Shape */");
  for (const [k, v] of Object.entries(rad)) theme.push(`  --radius-${k}: ${v};`);
  for (const [k, v] of Object.entries(sh)) theme.push(`  --shadow-${k}: ${v};`);
  theme.push("");
  theme.push("  /* Motion */");
  theme.push(`  --ease-standard: ${EASINGS[s.motion.easing]};`);
  theme.push(`  --default-transition-duration: ${s.motion.duration}ms;`);
  theme.push(`  --default-transition-timing-function: ${EASINGS[s.motion.easing]};`);

  const semanticTheme = [
    "--color-paper: var(--paper);",
    "--color-surface: var(--surface);",
    "--color-ink: var(--ink);",
    "--color-muted: var(--muted);",
    "--color-line: var(--line);",
    "--color-primary: var(--primary);",
    "--color-primary-fg: var(--primary-fg);",
    "--color-primary-soft: var(--primary-soft);",
    ...TONES.flatMap((t) => [`--color-${t}: var(--${t});`, `--color-${t}-soft: var(--${t}-soft);`]),
    "--color-highlight: var(--highlight);",
  ].map((l) => `  ${l}`);

  const light = block(modeVars(d, "light"), "  ");
  const dark = block(modeVars(d, "dark"), "  ");
  const darkNested = block(modeVars(d, "dark"), "    ");
  const lightNested = block(modeVars(d, "light"), "    ");

  return `/*
 * Design tokens. Generated by the token wizard on ${new Date().toISOString().slice(0, 10)}.
 * Fonts: ${s.fonts.heading} (headings), ${s.fonts.body} (body), ${s.fonts.ui} (UI), ${s.fonts.mono} (code)
 *
 * Semantic utilities: bg-paper, bg-surface, text-ink, text-muted, border-line,
 * text-primary, bg-primary, text-primary-fg, bg-primary-soft,
 * text-{info,success,warning,danger} + bg-{tone}-soft, bg-highlight.
 * Code blocks: Shiki's "css-variables" theme reads the --astro-code-* variables.
 * Families: font-heading, font-body, font-ui, font-mono. Measure: max-w-measure.
 * Dark mode follows the system; force with <html data-theme="dark|light">.
 */

@theme {
${theme.join("\n")}
}

/* Palettes: always emitted, usable as var(--color-accent-500) or bg-accent-500. */
@theme static {
${palettes.join("\n")}
}

@theme inline {
${semanticTheme.join("\n")}
}

@custom-variant dark {
  &:where([data-theme="dark"], [data-theme="dark"] *) {
    @slot;
  }
  @media (prefers-color-scheme: dark) {
    &:where(:root:not([data-theme="light"]), :root:not([data-theme="light"]) *) {
      @slot;
    }
  }
}

:root {
  color-scheme: light;
  --heading-weight: ${s.type.headingWeight};
${light}
}

:root[data-theme="dark"] {
  color-scheme: dark;
${dark}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
${darkNested}
  }
}

/*
 * Print in the light colours whatever the theme; both selectors outrank the dark ones above.
 * The sheet itself is the paper, so the page background is plain white, not the tinted screen paper.
 */
@media print {
  :root[data-theme], :root:not([data-theme]) {
    color-scheme: light;
${lightNested}
    --paper: oklch(100% 0 0);
  }
}

@layer base {
  html {
    background-color: var(--paper);
    color: var(--ink);
    font-family: var(--font-body);
    font-size: 100%;
    line-height: var(--leading-body);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  body {
    font-size: var(--text-base);
  }

  h1, h2, h3, h4 {
    font-family: var(--font-heading);
    font-weight: var(--heading-weight);
    letter-spacing: var(--tracking-heading);
    line-height: var(--leading-heading);
    text-wrap: balance;
  }

  p, li {
    text-wrap: pretty;
  }

  code, kbd, pre, samp {
    font-family: var(--font-mono);
    font-size: 0.875em;
  }

  ::selection {
    background-color: var(--primary-soft);
    color: var(--ink);
  }

  :focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }

  /* On paper the 20px base reads too large: scale the whole rem-based type down to about 11pt. */
  @media print {
    html { font-size: 75%; }
  }

  @page { margin: 15mm 18mm; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }
}

/*
 * Long-form article flow. Use <article class="prose-article"> around Markdown content.
 * Element styles only apply to elements WITHOUT a class (what Markdown produces), so
 * components placed inside an article (buttons, cards…) keep their own look.
 */
@utility prose-article {
  max-width: var(--container-measure);

  /* Spacing between blocks is based on the body size, not each element's own size. */
  & > * + * {
    margin-top: calc(${s.type.flow} * var(--text-base));
  }
  & h1:not([class]) { font-size: var(--text-4xl); }
  & h2:not([class]) { font-size: var(--text-2xl); margin-top: 2em; }
  & h3:not([class]) { font-size: var(--text-xl); margin-top: 1.6em; }
  & h2:not([class]) + *, & h3:not([class]) + * { margin-top: 0.6em; }
  & a:not([class]) {
    color: var(--primary);
    text-decoration-line: underline;
    text-decoration-thickness: 0.06em;
    text-underline-offset: 0.18em;
    transition: text-decoration-thickness var(--default-transition-duration) var(--ease-standard);
  }
  & a:not([class]):hover { text-decoration-thickness: 0.14em; }
  & blockquote:not([class]) {
    border-left: ${Math.max(2, s.shape.border * 2)}px solid var(--primary);
    padding-left: 1.25em;
    font-style: italic;
    color: var(--muted);
  }
  & :not(pre) > code:not([class]) {
    background: var(--surface);
    border: ${s.shape.border}px solid var(--line);
    border-radius: var(--radius-xs);
    padding: 0.1em 0.3em;
  }
  /* Fallback for code blocks not rendered by <CodeBlock>. Shiki adds class="astro-code". */
  & pre:not([class]), & pre.astro-code {
    background: var(--surface);
    border: ${s.shape.border}px solid var(--line);
    border-radius: var(--radius-md);
    padding: 1em 1.25em;
    overflow-x: auto;
    line-height: 1.55;
  }
  & ul:not([class]) { list-style: disc; padding-left: 1.25em; }
  & ol:not([class]) { list-style: decimal; padding-left: 1.25em; }
  & li:not([class]) + li:not([class]) { margin-top: 0.35em; }
  /* Section break: three spaced stars. */
  & hr:not([class]) {
    border: 0;
    height: auto;
    overflow: visible;
    margin-block: 2em;
    text-align: center;
    color: var(--muted);
  }
  & hr:not([class])::before { content: "*\\2003*\\2003*"; }
  & hr:not([class]) + * { margin-top: 0; }
  /* Opening paragraph: first line in small caps, drop cap sunk three lines. */
  & > p:first-child:not([class])::first-line { font-variant-caps: small-caps; letter-spacing: 0.03em; }
  @supports (initial-letter: 3) or (-webkit-initial-letter: 3) {
    & > p:first-child:not([class])::first-letter {
      -webkit-initial-letter: 3;
      initial-letter: 3;
      margin-right: 0.4em;
      font-family: var(--font-heading);
      font-variant-caps: normal;
    }
  }
  /* Tables scroll sideways on small screens instead of widening the page. */
  & table:not([class]) {
    display: block;
    overflow-x: auto;
    border-collapse: collapse;
    font-size: var(--text-sm);
    font-variant-numeric: lining-nums tabular-nums;
  }
  & th:not([class]), & td:not([class]) { padding: 0.5em 1.5em 0.5em 0; text-align: left; vertical-align: top; }
  & th:not([class]) { font-family: var(--font-ui); font-weight: 600; border-bottom: 2px solid var(--ink); }
  & td:not([class]) { border-bottom: 1px solid var(--line); }
  & figcaption:not([class]) { font-family: var(--font-ui); font-size: var(--text-sm); color: var(--muted); margin-top: 0.5em; }
  & img:not([class]) { border-radius: var(--radius-md); }
  & mark:not([class]) {
    background: var(--highlight);
    color: var(--ink);
    padding: 0 0.15em;
    border-radius: var(--radius-xs);
  }

  /* <aside class="callout" data-tone="info|success|warning|danger"><p class="callout-title">Note</p>…</aside> */
  & .callout {
    --tone: var(--info);
    --tone-soft: var(--info-soft);
    background: var(--tone-soft);
    border-left: ${Math.max(3, s.shape.border * 2)}px solid var(--tone);
    border-radius: var(--radius-md);
    padding: 0.9em 1.15em;
    font-size: var(--text-sm);
  }
  & .callout > * + * { margin-top: 0.5em; }
  & .callout-title {
    color: var(--tone);
    font-family: var(--font-ui);
    font-weight: 600;
  }
${TONES.map((t) => `  & .callout[data-tone="${t}"] { --tone: var(--${t}); --tone-soft: var(--${t}-soft); }`).join("\n")}
}

/*
 * Real small caps with old-style figures, for kickers, datelines and abbreviations.
 * Pair with font-body (${s.fonts.body}): other faces may only fake small caps.
 */
@utility small-caps {
  font-variant-caps: all-small-caps;
  font-variant-numeric: oldstyle-nums;
  letter-spacing: 0.06em;
}

/*
 * Lines of a highlighted code block (Shiki's .line spans), used by <CodeBlock>:
 * numbers in the gutter, tinted highlighted, added and removed lines.
 */
@utility code-lines {
  counter-reset: line;

  & code { display: block; width: max-content; min-width: 100%; }
  & .line { display: inline-block; width: 100%; padding-right: 1.25em; counter-increment: line; }
  & .line::before {
    content: counter(line);
    display: inline-block;
    width: 2.5em;
    margin-right: 1.25em;
    text-align: right;
    color: var(--muted);
    user-select: none;
  }
  & .line.highlighted { background: var(--info-soft); }
  & .line.diff.add { background: var(--success-soft); }
  & .line.diff.remove { background: var(--danger-soft); }
  & .line.diff.add::before { content: "+"; color: var(--success); }
  & .line.diff.remove::before { content: "-"; color: var(--danger); }
}
`;
}

export function generateJson(s: WizardState): string {
  const d = derive(s);
  const hexes = (m: Semantic) =>
    Object.fromEntries(Object.entries(m).map(([k, c]) => [k, { oklch: c.css, hex: c.hex }]));
  const xhex = (x: Extras) => ({
    status: Object.fromEntries(TONES.map((t) => [t, { fg: x.status[t].fg.hex, soft: x.status[t].soft.hex }])),
    highlight: x.highlight.hex,
    code: Object.fromEntries(SYNTAX_KEYS.map((k) => [k, x.code[k].hex])),
  });
  const fonts = Object.fromEntries(
    Object.entries(s.fonts).map(([role, family]) => {
      const def = fontByFamily(family);
      return [role, { family, category: def.category, variable: !def.weights, italics: def.ital }];
    }),
  );
  return (
    JSON.stringify(
      {
        $schema: "token-wizard/v1",
        generated: new Date().toISOString(),
        decisions: s,
        fonts,
        semantic: { light: hexes(d.light), dark: hexes(d.dark) },
        supporting: { light: xhex(d.lightX), dark: xhex(d.darkX) },
      },
      null,
      2,
    ) + "\n"
  );
}
