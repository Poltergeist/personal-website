import { Component, useEffect, useMemo, useState, type ReactNode } from "react";
import { contrast, STEPS, type Color, type Scale, type Step } from "./color.ts";
import { FONTS, fontByFamily, googleUrl, stack, weightsFor, type FontCategory } from "./fonts.ts";
import { FONT_FEATURES, type FontFeatures } from "./font-features.ts";
import Preview from "./Preview.tsx";
import {
  DEFAULT_STATE,
  derive,
  generateCss,
  generateJson,
  normalize,
  PRESETS,
  sizeValue,
  SYNTAX_KEYS,
  TONES,
  typeScale,
  type Extras,
  type Semantic,
  type SyntaxStyle,
  type Tone,
  type WizardState,
} from "./tokens.ts";

const STORAGE_KEY = "token-wizard:v1";
const STEP_NAMES = ["Start", "Typography", "Type scale", "Color", "Supporting", "Shape & motion", "Export"] as const;
const EXPORT_STEP = STEP_NAMES.length - 1;

/* ------------------------------------------------------------------ */
/* Small UI primitives (wizard chrome uses plain Tailwind zinc)        */
/* ------------------------------------------------------------------ */

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="border-b border-zinc-200 px-5 py-5 last:border-0">
      <h3 className="text-[13px] font-semibold text-zinc-900">{title}</h3>
      {hint && <p className="mt-1 text-xs leading-relaxed text-zinc-500">{hint}</p>}
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function Slider(props: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
  trackStyle?: React.CSSProperties;
}) {
  const { label, value, min, max, step, onChange, format, trackStyle } = props;
  return (
    <label className="block">
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-zinc-600">{label}</span>
        <span className="font-mono text-zinc-900 tabular-nums">{format ? format(value) : value}</span>
      </div>
      <input
        type="range"
        className="w-full accent-zinc-900"
        style={trackStyle}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

function Segmented<T extends string | number>(props: {
  label?: string;
  value: T;
  options: { value: T; label: ReactNode; title?: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div>
      {props.label && <div className="mb-1 text-xs text-zinc-600">{props.label}</div>}
      <div className="flex flex-wrap gap-1 rounded-lg bg-zinc-100 p-1">
        {props.options.map((o) => (
          <button
            key={String(o.value)}
            title={o.title}
            onClick={() => props.onChange(o.value)}
            className={`min-w-0 flex-1 rounded-md px-2 py-1.5 text-xs whitespace-nowrap transition ${
              o.value === props.value
                ? "bg-white font-medium text-zinc-900 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between text-xs text-zinc-600">
      {label}
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-5 w-9 rounded-full transition ${checked ? "bg-zinc-900" : "bg-zinc-300"}`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
            checked ? "left-[18px]" : "left-0.5"
          }`}
        />
      </button>
    </label>
  );
}

const CATEGORY_LABEL: Record<FontCategory, string> = {
  serif: "Serif",
  sans: "Sans",
  display: "Display",
  mono: "Mono",
};

/* ---------- Font features ---------- */

interface FeatureDef {
  id: string;
  label: string;
  title: string;
  test: (x: FontFeatures, family: string) => boolean;
  /** Only shown/filterable for these categories (default: all). */
  only?: FontCategory[];
  /** Needs the full font files: Google Fonts' served files strip it. */
  full?: boolean;
}

const FEATURES: FeatureDef[] = [
  { id: "italic", label: "Italics", title: "Real italic designs (otherwise the browser slants the roman)", test: (x) => x.italic },
  { id: "variable", label: "Variable", title: "Variable weight axis: any weight in the range, one file", test: (x) => !!x.axes.wght },
  { id: "opsz", label: "Optical sizes", title: "Letterforms adapt to the font size (sturdier small text, finer headlines)", test: (x) => !!x.axes.opsz },
  { id: "smcp", label: "Small caps", title: "True small capitals (font-variant-caps: small-caps)", test: (x) => x.features.includes("smcp"), full: true },
  { id: "onum", label: "Old-style 123", title: "Old-style figures that sit nicely in running text (font-variant-numeric: oldstyle-nums)", test: (x) => x.features.includes("onum"), full: true },
  { id: "tnum", label: "Tabular 123", title: "Equal-width figures for tables and numbers that update (tabular-nums)", test: (x) => x.features.includes("tnum") },
  { id: "frac", label: "Fractions", title: "Real fractions like 1/2 (diagonal-fractions)", test: (x) => x.features.includes("frac") },
  { id: "supsub", label: "Super/sub", title: "Designed superscripts and subscripts for footnotes and formulas", test: (x) => x.features.includes("sups") && x.features.includes("subs"), full: true },
  { id: "zero", label: "Slashed 0", title: "Slashed zero to tell 0 from O (slashed-zero)", test: (x) => x.features.includes("zero"), full: true },
  { id: "codelig", label: "Code ligatures", title: "Ligatures for -> != => and similar (font-variant-ligatures)", test: (x) => x.codeLigatures, only: ["mono"] },
  { id: "cyrillic", label: "Cyrillic", title: "Covers Cyrillic", test: (x) => x.scripts.includes("cyrillic") },
  { id: "greek", label: "Greek", title: "Covers Greek", test: (x) => x.scripts.includes("greek") },
];

const featuresFor = (cats: FontCategory[]) => FEATURES.filter((f) => !f.only || f.only.some((c) => cats.includes(c)));

function FeatureBadges({ family, compact = false }: { family: string; compact?: boolean }) {
  const x = FONT_FEATURES[family];
  if (!x) return null;
  const cat = fontByFamily(family).category;
  const list = featuresFor([cat]).filter((f) => f.test(x, family));
  const w = x.axes.wght;
  const extras = [
    x.stylisticSets ? `${x.stylisticSets} stylistic sets` : null,
    x.characterVariants ? `${x.characterVariants} character variants` : null,
  ].filter(Boolean);
  return (
    <div className={`flex flex-wrap gap-1 ${compact ? "mt-1" : "mt-2"}`}>
      {!x.italic && (cat === "serif" || cat === "sans") && (
        <span title="No italic design: the browser will fake a slanted version" className="rounded bg-amber-100 px-1.5 py-px text-[10px] text-amber-800">
          No italics
        </span>
      )}
      {list.map((f) => (
        <span
          key={f.id}
          title={f.title + (f.full ? ". Needs the self-hosted full font files." : "")}
          className="rounded bg-zinc-100 px-1.5 py-px text-[10px] text-zinc-700"
        >
          {f.id === "variable" && w ? `${w[0]}–${w[1]}` : f.label}
          {f.full && <sup className="text-zinc-400">*</sup>}
        </span>
      ))}
      {!compact && extras.length > 0 && (
        <span title="OpenType alternates you can switch on in CSS" className="rounded bg-zinc-100 px-1.5 py-px text-[10px] text-zinc-500">
          {extras.join(", ")}
        </span>
      )}
      {!compact && (
        <span className="rounded px-1.5 py-px text-[10px] text-zinc-400" title="Number of glyphs in the full font">
          {x.glyphs.toLocaleString()} glyphs
        </span>
      )}
    </div>
  );
}

function FontPicker(props: {
  label: string;
  value: string;
  categories: FontCategory[];
  onChange: (family: string) => void;
  sample?: string;
}) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<FontCategory | "all">("all");
  const [must, setMust] = useState<string[]>([]);
  const current = fontByFamily(props.value);
  const available = featuresFor(props.categories);
  const required = available.filter((f) => must.includes(f.id));
  const inCategory = FONTS.filter(
    (f) => props.categories.includes(f.category) && (filter === "all" || f.category === filter),
  );
  const list = inCategory.filter((f) => {
    const x = FONT_FEATURES[f.family];
    return required.every((r) => x && r.test(x, f.family));
  });
  const toggle = (id: string) => setMust((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));
  return (
    <div className="rounded-lg border border-zinc-200 bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-start justify-between gap-3 px-3 py-2.5 text-left"
      >
        <div className="min-w-0">
          <div className="text-[11px] tracking-wide text-zinc-500 uppercase">{props.label}</div>
          <div className="truncate text-lg text-zinc-900" style={{ fontFamily: stack(current.family) }}>
            {current.family}
          </div>
          <div className="truncate text-[11px] text-zinc-500">{current.note}</div>
          <FeatureBadges family={current.family} />
        </div>
        <span className={`mt-1 text-zinc-400 transition ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      {open && (
        <div className="border-t border-zinc-200">
          {props.categories.length > 1 && (
            <div className="flex gap-1 px-3 pt-2">
              {(["all", ...props.categories] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] ${
                    filter === c ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                  }`}
                >
                  {c === "all" ? "All" : CATEGORY_LABEL[c]}
                </button>
              ))}
            </div>
          )}
          <div className="px-3 pt-2">
            <div className="mb-1 flex items-baseline justify-between text-[10px] text-zinc-500">
              <span>Must have</span>
              <span>
                {list.length} of {inCategory.length}
                {must.length > 0 && (
                  <button onClick={() => setMust([])} className="ml-2 underline hover:text-zinc-800">
                    clear
                  </button>
                )}
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {available.map((f) => (
                <button
                  key={f.id}
                  title={f.title}
                  onClick={() => toggle(f.id)}
                  className={`rounded border px-1.5 py-0.5 text-[10px] transition ${
                    must.includes(f.id)
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <ul className="max-h-80 overflow-y-auto p-1.5">
            {list.length === 0 && <li className="px-2.5 py-3 text-xs text-zinc-500">No font has all of these.</li>}
            {list.map((f) => (
              <li key={f.family}>
                <button
                  onClick={() => {
                    props.onChange(f.family);
                    setOpen(false);
                  }}
                  className={`w-full rounded-md px-2.5 py-2 text-left transition hover:bg-zinc-100 ${
                    f.family === props.value ? "bg-zinc-100 ring-1 ring-zinc-300" : ""
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-base text-zinc-900" style={{ fontFamily: stack(f.family) }}>
                      {f.family}
                    </span>
                    <span className="shrink-0 text-[10px] text-zinc-400 uppercase">{f.category}</span>
                  </div>
                  <div className="truncate text-xs text-zinc-500" style={{ fontFamily: stack(f.family) }}>
                    {props.sample ?? "The quick brown fox jumps over the lazy dog"}
                  </div>
                  <FeatureBadges family={f.family} compact />
                </button>
              </li>
            ))}
          </ul>
          <p className="border-t border-zinc-100 px-3 py-2 text-[10px] leading-snug text-zinc-400">
            * Present in the full font files but stripped from the files Google Fonts serves, so the preview here cannot
            show it. It works once the site self-hosts the full fonts.
          </p>
        </div>
      )}
    </div>
  );
}

function ScaleRow({ scale, highlight }: { scale: Scale; highlight?: Step[] }) {
  return (
    <div className="flex overflow-hidden rounded-md ring-1 ring-zinc-200">
      {STEPS.map((s) => (
        <div
          key={s}
          className="relative h-9 flex-1"
          style={{ background: scale[s].css }}
          title={`${s}: ${scale[s].css} ${scale[s].hex}`}
        >
          {highlight?.includes(s) && (
            <span className="absolute inset-x-0 bottom-0.5 text-center text-[9px] font-bold text-white mix-blend-difference">
              ●
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function Badge({ ratio, min = 4.5 }: { ratio: number; min?: number }) {
  const pass = ratio >= min;
  const aaa = ratio >= (min === 3 ? 4.5 : 7);
  return (
    <span
      className={`rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
        pass ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-700"
      }`}
    >
      {ratio.toFixed(1)} {aaa ? "AAA" : pass ? "AA" : "fail"}
    </span>
  );
}

function ContrastTable({ light, dark }: { light: Semantic; dark: Semantic }) {
  const rows: [string, (m: Semantic) => [Color, Color], number][] = [
    ["Body text", (m) => [m.ink, m.paper], 4.5],
    ["Muted text", (m) => [m.muted, m.paper], 4.5],
    ["Muted on surface", (m) => [m.muted, m.surface], 4.5],
    ["Links", (m) => [m.primary, m.paper], 4.5],
    ["Button label", (m) => [m.primaryFg, m.primary], 4.5],
    ["Border vs paper", (m) => [m.line, m.paper], 1.2],
  ];
  return (
    <table className="w-full text-xs">
      <thead>
        <tr className="text-left text-zinc-500">
          <th className="pb-1 font-normal">Pair</th>
          <th className="pb-1 font-normal">Light</th>
          <th className="pb-1 font-normal">Dark</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, pick, min]) => (
          <tr key={label}>
            <td className="py-0.5 text-zinc-700">{label}</td>
            {[light, dark].map((m, i) => {
              const [a, b] = pick(m);
              return (
                <td key={i} className="py-0.5">
                  {min < 3 ? (
                    <span className="font-mono text-[10px] text-zinc-500">{contrast(a, b).toFixed(2)}</span>
                  ) : (
                    <Badge ratio={contrast(a, b)} min={min} />
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const TONE_LABEL: Record<Tone, string> = {
  info: "Info / note",
  success: "Success / tip",
  warning: "Warning",
  danger: "Danger / caution",
};

function ToneChip({ tone, light, dark }: { tone: Tone; light: Extras; dark: Extras }) {
  return (
    <div className="flex shrink-0 overflow-hidden rounded-md ring-1 ring-zinc-200">
      {[light, dark].map((x, i) => (
        <div
          key={i}
          className="flex h-9 w-9 items-center justify-center text-sm font-bold"
          style={{ background: x.status[tone].soft.css, color: x.status[tone].fg.css }}
        >
          Aa
        </div>
      ))}
    </div>
  );
}

const CODE_LABEL: Partial<Record<(typeof SYNTAX_KEYS)[number], string>> = {
  "token-keyword": "keyword",
  "token-string": "string",
  "token-function": "function",
  "token-constant": "constant",
  "token-parameter": "param",
  "token-comment": "comment",
};

function CodeSwatches({ x }: { x: Extras }) {
  return (
    <div className="rounded-md p-2 font-mono text-[11px] leading-5" style={{ background: x.code.background.css }}>
      {Object.entries(CODE_LABEL).map(([k, label]) => (
        <div key={k} style={{ color: x.code[k as keyof Extras["code"]].css }}>
          {label}
        </div>
      ))}
    </div>
  );
}

function SupportingContrast(props: { light: Semantic; dark: Semantic; lightX: Extras; darkX: Extras }) {
  const rows: [string, (m: Semantic, x: Extras) => [Color, Color]][] = [
    ...TONES.map((t) => [`${TONE_LABEL[t]} on its tint`, (_m: Semantic, x: Extras) => [x.status[t].fg, x.status[t].soft]] as [string, (m: Semantic, x: Extras) => [Color, Color]]),
    ["Text on highlight", (m, x) => [m.ink, x.highlight]],
    ...(["token-keyword", "token-string", "token-function", "token-constant", "token-comment"] as const).map(
      (k) => [`Code ${CODE_LABEL[k]}`, (_m: Semantic, x: Extras) => [x.code[k], x.code.background]] as [string, (m: Semantic, x: Extras) => [Color, Color]],
    ),
  ];
  return (
    <table className="w-full text-xs">
      <thead>
        <tr className="text-left text-zinc-500">
          <th className="pb-1 font-normal">Pair</th>
          <th className="pb-1 font-normal">Light</th>
          <th className="pb-1 font-normal">Dark</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, pick]) => (
          <tr key={label}>
            <td className="py-0.5 text-zinc-700">{label}</td>
            <td className="py-0.5"><Badge ratio={contrast(...pick(props.light, props.lightX))} /></td>
            <td className="py-0.5"><Badge ratio={contrast(...pick(props.dark, props.darkX))} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ------------------------------------------------------------------ */
/* Specimen view (type ramp + palettes)                                */
/* ------------------------------------------------------------------ */

function Specimen({ state, mode }: { state: WizardState; mode: "light" | "dark" }) {
  const d = derive(state);
  const m = mode === "light" ? d.light : d.dark;
  const scale = typeScale(state.type).slice().reverse();
  return (
    <div
      className="h-full overflow-y-auto p-8"
      style={{ background: m.paper.css, color: m.ink.css, containerType: "inline-size" }}
    >
      <h2 className="mb-4 text-xs tracking-widest uppercase" style={{ color: m.muted.css, fontFamily: stack(state.fonts.ui) }}>
        Type scale
      </h2>
      <div className="space-y-3">
        {scale.map((st) => (
          <div key={st.name} className="flex items-baseline gap-4 border-b pb-3" style={{ borderColor: m.line.css }}>
            <div className="w-28 shrink-0 font-mono text-[11px]" style={{ color: m.muted.css }}>
              {st.name}
              <br />
              {st.min === st.max ? `${Math.round(st.max * 16)}px` : `${Math.round(st.min * 16)}→${Math.round(st.max * 16)}px`}
              <span className="opacity-60"> / {st.lh}</span>
            </div>
            <div
              className="min-w-0 truncate"
              style={{
                fontSize: sizeValue(st, "cqi"),
                lineHeight: st.lh,
                fontFamily: stack(st.n >= 2 ? state.fonts.heading : state.fonts.body),
                fontWeight: st.n >= 2 ? state.type.headingWeight : 400,
                letterSpacing: st.n >= 2 ? `${state.type.headingTracking}em` : undefined,
              }}
            >
              {st.n >= 2 ? "Quiet corners of the web" : "Body copy should feel effortless to read for a long time."}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 mb-4 text-xs tracking-widest uppercase" style={{ color: m.muted.css, fontFamily: stack(state.fonts.ui) }}>
        Palettes
      </h2>
      {(["neutral", "accent"] as const).map((k) => (
        <div key={k} className="mb-5">
          <div className="mb-1 font-mono text-[11px]" style={{ color: m.muted.css }}>
            {k}
          </div>
          <div className="grid grid-cols-11 gap-1">
            {STEPS.map((s) => (
              <div key={s}>
                <div className="h-14 rounded" style={{ background: d[k][s].css, boxShadow: `inset 0 0 0 1px ${m.line.css}` }} />
                <div className="mt-1 font-mono text-[10px]" style={{ color: m.muted.css }}>
                  {s}
                  <br />
                  {d[k][s].hex}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <h2 className="mt-10 mb-4 text-xs tracking-widest uppercase" style={{ color: m.muted.css, fontFamily: stack(state.fonts.ui) }}>
        Semantic ({mode})
      </h2>
      <div className="grid grid-cols-4 gap-3">
        {Object.entries(m).map(([k, c]) => (
          <div key={k} className="overflow-hidden rounded-lg" style={{ boxShadow: `0 0 0 1px ${m.line.css}` }}>
            <div className="h-12" style={{ background: c.css }} />
            <div className="p-2 font-mono text-[10px]">
              <div style={{ color: m.ink.css }}>{k}</div>
              <div style={{ color: m.muted.css }}>{c.hex}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3">
        {TONES.map((t) => {
          const x = (mode === "light" ? d.lightX : d.darkX).status[t];
          return (
            <div key={t} className="rounded-lg p-3 font-mono text-[10px]" style={{ background: x.soft.css, color: x.fg.css }}>
              <div className="text-sm font-bold">{t}</div>
              {x.fg.hex} on {x.soft.hex}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Wizard                                                              */
/* ------------------------------------------------------------------ */

const NEUTRAL_PRESETS = [
  { label: "Pure", hue: 0, chroma: 0 },
  { label: "Warm", hue: 70, chroma: 0.012 },
  { label: "Paper", hue: 85, chroma: 0.02 },
  { label: "Cool", hue: 250, chroma: 0.012 },
  { label: "Olive", hue: 115, chroma: 0.01 },
  { label: "Rose", hue: 10, chroma: 0.01 },
];

const ACCENT_PRESETS = [
  { label: "Crimson", hue: 22 },
  { label: "Rust", hue: 42 },
  { label: "Amber", hue: 70 },
  { label: "Forest", hue: 150 },
  { label: "Teal", hue: 190 },
  { label: "Blue", hue: 255 },
  { label: "Indigo", hue: 275 },
  { label: "Violet", hue: 300 },
  { label: "Magenta", hue: 340 },
];

interface Draft {
  state: WizardState;
  updatedAt: number;
}

interface SavedFile {
  state: WizardState;
  at: number;
}

/** Unsaved work kept in the browser. Older versions stored the bare state without a timestamp. */
function readDraft(): Draft | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (p && typeof p === "object" && "state" in p && typeof p.updatedAt === "number") {
      return { state: normalize(p.state), updatedAt: p.updatedAt };
    }
    return { state: normalize(p), updatedAt: 0 };
  } catch {
    return null;
  }
}

/** The decisions last written to packages/tokens/tokens.json by "Save to project". */
async function readSavedFile(): Promise<SavedFile | null> {
  try {
    const res = await fetch("/__token-wizard/load", { cache: "no-store" });
    if (!res.ok) return null;
    const j = await res.json();
    if (!j?.decisions) return null;
    return { state: normalize(j.decisions), at: Date.parse(j.generated) || 0 };
  } catch {
    return null;
  }
}

const same = (a: WizardState, b: WizardState) => JSON.stringify(a) === JSON.stringify(b);

const STEP_SLUGS = STEP_NAMES.map((n) => n.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, ""));

function stepFromHash() {
  const slug = location.hash.replace(/^#/, "");
  const i = STEP_SLUGS.indexOf(slug);
  return i >= 0 ? i : 0;
}

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="mx-auto max-w-lg p-10 font-[system-ui] text-sm text-zinc-800">
        <h1 className="text-base font-semibold">The wizard hit an error</h1>
        <pre className="mt-3 overflow-auto rounded bg-zinc-200 p-3 text-xs">{this.state.error.message}</pre>
        <p className="mt-3 text-zinc-600">
          Your saved tokens in <code>packages/tokens/tokens.json</code> are untouched. Reloading usually fixes this. If it does
          not, discard the browser draft and reload from the saved file.
        </p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => location.reload()} className="rounded-lg bg-zinc-900 px-3 py-1.5 text-white">
            Reload
          </button>
          <button
            onClick={() => {
              localStorage.removeItem(STORAGE_KEY);
              location.reload();
            }}
            className="rounded-lg border border-zinc-300 px-3 py-1.5"
          >
            Discard draft and reload
          </button>
        </div>
      </div>
    );
  }
}

export default function Wizard() {
  const [boot, setBoot] = useState<{ initial: WizardState; saved: SavedFile | null; note: string } | null>(null);

  useEffect(() => {
    (async () => {
      const [file, draft] = [await readSavedFile(), readDraft()];
      if (draft && file && draft.updatedAt > file.at && !same(draft.state, file.state)) {
        setBoot({ initial: draft.state, saved: file, note: "Restored unsaved changes from this browser" });
      } else if (file) {
        setBoot({ initial: file.state, saved: file, note: "Loaded from packages/tokens/tokens.json" });
      } else if (draft) {
        setBoot({ initial: draft.state, saved: null, note: "Restored from this browser" });
      } else {
        setBoot({ initial: DEFAULT_STATE, saved: null, note: "Starting from the Editorial preset" });
      }
    })();
  }, []);

  if (!boot) {
    return <div className="flex h-screen items-center justify-center font-[system-ui] text-sm text-zinc-500">Loading…</div>;
  }
  return (
    <ErrorBoundary>
      <WizardApp {...boot} />
    </ErrorBoundary>
  );
}

export function WizardApp({ initial, saved: savedInitial, note }: { initial: WizardState; saved: SavedFile | null; note: string }) {
  const [state, setState] = useState<WizardState>(initial);
  const [saved, setSaved] = useState<SavedFile | null>(savedInitial);
  const [step, setStep] = useState(stepFromHash);
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [view, setView] = useState<"article" | "specimen">("article");
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const dirty = !saved || !same(state, saved.state);

  // Keep unsaved work in the browser; drop the draft once it matches the saved file.
  useEffect(() => {
    try {
      if (dirty) localStorage.setItem(STORAGE_KEY, JSON.stringify({ state, updatedAt: Date.now() } satisfies Draft));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage unavailable: the saved file is still the source of truth */
    }
  }, [state, dirty]);

  // Remember the current step in the URL so a reload stays on it.
  useEffect(() => {
    history.replaceState(null, "", `#${STEP_SLUGS[step]}`);
  }, [step]);

  // Load every catalogue font so the pickers can render in their own face.
  useEffect(() => {
    for (const f of FONTS) {
      const id = `gf-${f.family.replace(/ /g, "-")}`;
      if (document.getElementById(id)) continue;
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = googleUrl(f.family);
      document.head.appendChild(link);
    }
  }, []);

  const d = useMemo(() => derive(state), [state]);
  const css = useMemo(() => (step === EXPORT_STEP ? generateCss(state) : ""), [state, step]);

  const set = <K extends keyof WizardState>(k: K, patch: Partial<WizardState[K]>) =>
    setState((s) => ({ ...s, [k]: { ...s[k], ...patch } }));

  const setHeadingFont = (family: string) => {
    const ws = weightsFor(family);
    const w = ws.includes(state.type.headingWeight)
      ? state.type.headingWeight
      : ws.reduce((a, b) => (Math.abs(b - 600) < Math.abs(a - 600) ? b : a), ws[0]);
    setState((s) => ({ ...s, fonts: { ...s.fonts, heading: family }, type: { ...s.type, headingWeight: w } }));
  };

  async function save() {
    setSaveMsg("Saving…");
    try {
      const res = await fetch("/__token-wizard/save", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ css: generateCss(state), json: generateJson(state) }),
      });
      const data = (await res.json()) as { ok: boolean; files?: string[]; error?: string; fontsStale?: boolean };
      if (data.ok) setSaved({ state, at: Date.now() });
      setSaveMsg(
        !data.ok
          ? `Error: ${data.error}`
          : data.fontsStale
            ? `Saved. Your fonts changed: run "pnpm fonts" in the repo root to self-host the new ones.`
            : `Saved ${data.files?.join(", ")}`,
      );
    } catch (e) {
      setSaveMsg(`Error: ${(e as Error).message}. Is the dev server running?`);
    }
  }

  const headingWeights = weightsFor(state.fonts.heading);
  const t = state.type;
  const c = state.color;

  const panels: ReactNode[] = [
    /* 0 — Start */
    <>
      <Section
        title="Pick a starting point"
        hint="Each preset sets everything at once. Use it as a baseline and refine it in the next steps. You can come back at any time."
      >
        <div className="grid gap-2">
          {PRESETS.map((p) => {
            const pd = derive(p.state);
            return (
              <button
                key={p.name}
                onClick={() => setState(p.state)}
                className="group flex items-stretch gap-3 rounded-lg border border-zinc-200 bg-white p-2.5 text-left transition hover:border-zinc-400"
              >
                <div
                  className="flex w-16 shrink-0 flex-col items-center justify-center rounded-md"
                  style={{
                    background: pd.light.paper.css,
                    color: pd.light.ink.css,
                    borderRadius: Math.min(p.state.shape.radius, 12),
                    boxShadow: `inset 0 0 0 1px ${pd.light.line.css}`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: stack(p.state.fonts.heading),
                      fontWeight: p.state.type.headingWeight,
                      fontSize: 22,
                      lineHeight: 1,
                    }}
                  >
                    Aa
                  </span>
                  <span className="mt-1 h-1 w-6 rounded-full" style={{ background: pd.light.primary.css }} />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-zinc-900">{p.name}</div>
                  <div className="text-xs text-zinc-500">{p.blurb}</div>
                  <div className="mt-1 truncate text-[10px] text-zinc-400">
                    {p.state.fonts.heading} / {p.state.fonts.body} / {p.state.fonts.mono}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </Section>
    </>,

    /* 1 — Typography */
    <>
      <Section
        title="Typefaces"
        hint="Body is the face you'll read for minutes at a time, so choose it first. Headings can carry more personality. The UI font is for navigation, metadata and captions."
      >
        <FontPicker label="Body" value={state.fonts.body} categories={["serif", "sans"]} onChange={(v) => set("fonts", { body: v })} />
        <FontPicker label="Headings" value={state.fonts.heading} categories={["serif", "sans", "display"]} onChange={setHeadingFont} sample="Building a quiet corner" />
        <FontPicker label="UI / meta" value={state.fonts.ui} categories={["sans", "serif"]} onChange={(v) => set("fonts", { ui: v })} sample="Articles · Projects · 7 min read" />
        <FontPicker label="Code" value={state.fonts.mono} categories={["mono"]} onChange={(v) => set("fonts", { mono: v })} sample="const fn = (x) => x !== null;" />
      </Section>
      <Section title="Heading style">
        <Segmented
          label="Weight"
          value={t.headingWeight}
          options={headingWeights.map((w) => ({ value: w, label: w }))}
          onChange={(v) => set("type", { headingWeight: v })}
        />
        <Slider
          label="Letter spacing"
          value={t.headingTracking}
          min={-0.05}
          max={0.03}
          step={0.005}
          format={(v) => `${v.toFixed(3)}em`}
          onChange={(v) => set("type", { headingTracking: v })}
        />
      </Section>
    </>,

    /* 2 — Type scale */
    <>
      <Section title="Size & rhythm" hint="For long-form reading, 17–20px body text and 60–75 characters per line are comfortable.">
        <Slider label="Body size" value={t.base} min={15} max={22} step={0.5} format={(v) => `${v}px`} onChange={(v) => set("type", { base: v })} />
        <Slider label="Line length (measure)" value={t.measure} min={50} max={85} step={1} format={(v) => `${v}ch`} onChange={(v) => set("type", { measure: v })} />
        <Slider label="Body line height" value={t.leading} min={1.35} max={1.9} step={0.05} format={(v) => v.toFixed(2)} onChange={(v) => set("type", { leading: v })} />
        <Slider label="Heading line height" value={t.headingLeading} min={0.95} max={1.4} step={0.05} format={(v) => v.toFixed(2)} onChange={(v) => set("type", { headingLeading: v })} />
        <Slider label="Paragraph spacing" value={t.flow} min={0.75} max={2} step={0.05} format={(v) => `${v.toFixed(2)}em`} onChange={(v) => set("type", { flow: v })} />
      </Section>
      <Section title="Modular scale" hint="Each step is the previous one multiplied by the ratio. Larger ratios give more dramatic headings.">
        <Segmented
          label="Desktop ratio"
          value={t.ratio}
          options={[
            { value: 1.125, label: "1.125", title: "Major second" },
            { value: 1.2, label: "1.2", title: "Minor third" },
            { value: 1.25, label: "1.25", title: "Major third" },
            { value: 1.333, label: "1.333", title: "Perfect fourth" },
            { value: 1.414, label: "1.414", title: "Augmented fourth" },
          ]}
          onChange={(v) => set("type", { ratio: v })}
        />
        <Toggle label="Fluid headings (shrink on small screens)" checked={t.fluid} onChange={(v) => set("type", { fluid: v })} />
        {t.fluid && (
          <Segmented
            label="Mobile ratio"
            value={t.mobileRatio}
            options={[1.125, 1.15, 1.2, 1.25].map((v) => ({ value: v, label: v }))}
            onChange={(v) => set("type", { mobileRatio: v })}
          />
        )}
        <p className="text-xs text-zinc-500">Tip: switch the preview to “Specimen” and “Mobile” to see the whole ramp.</p>
      </Section>
    </>,

    /* 3 — Color */
    <>
      <Section title="Neutrals" hint="These greys carry text, backgrounds and borders. A small tint gives the page warmth or coolness.">
        <div className="flex flex-wrap gap-1.5">
          {NEUTRAL_PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => set("color", { neutralHue: p.hue, neutralChroma: p.chroma })}
              className={`rounded-full border px-2.5 py-1 text-xs ${
                c.neutralHue === p.hue && c.neutralChroma === p.chroma
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
              }`}
            >
              {p.label}
            </button>
          ))}
          <button
            onClick={() => set("color", { neutralHue: c.accentHue, neutralChroma: 0.012 })}
            className="rounded-full border border-dashed border-zinc-300 px-2.5 py-1 text-xs text-zinc-600 hover:border-zinc-500"
          >
            Match accent
          </button>
        </div>
        <ScaleRow scale={d.neutral} />
        <Slider label="Tint hue" value={c.neutralHue} min={0} max={360} step={1} format={(v) => `${v}°`} onChange={(v) => set("color", { neutralHue: v })} />
        <Slider label="Tint strength" value={c.neutralChroma} min={0} max={0.04} step={0.002} format={(v) => v.toFixed(3)} onChange={(v) => set("color", { neutralChroma: v })} />
        <Segmented
          label="Page background (light)"
          value={c.paper}
          options={[
            { value: "white", label: "White" },
            { value: "50", label: "Neutral 50" },
            { value: "100", label: "Neutral 100" },
          ]}
          onChange={(v) => set("color", { paper: v })}
        />
        <Segmented
          label="Page background (dark)"
          value={c.darkBg}
          options={[
            { value: 950, label: "Deep (950)" },
            { value: 900, label: "Soft (900)" },
          ]}
          onChange={(v) => set("color", { darkBg: v })}
        />
      </Section>
      <Section title="Accent" hint="Used for links, buttons, highlights and selection. One accent is usually enough for a blog.">
        <div className="flex flex-wrap gap-1.5">
          {ACCENT_PRESETS.map((p) => (
            <button
              key={p.label}
              title={p.label}
              onClick={() => set("color", { accentHue: p.hue })}
              className={`h-7 w-7 rounded-full ring-offset-2 transition ${c.accentHue === p.hue ? "ring-2 ring-zinc-900" : "hover:scale-110"}`}
              style={{ background: `oklch(60% ${Math.max(c.accentChroma, 0.1)} ${p.hue})` }}
            />
          ))}
        </div>
        <ScaleRow scale={d.accent} highlight={[c.linkLight, c.linkDark]} />
        <Slider
          label="Hue"
          value={c.accentHue}
          min={0}
          max={360}
          step={1}
          format={(v) => `${v}°`}
          onChange={(v) => set("color", { accentHue: v })}
        />
        <Slider
          label="Saturation (chroma)"
          value={c.accentChroma}
          min={0.03}
          max={0.26}
          step={0.005}
          format={(v) => v.toFixed(3)}
          onChange={(v) => set("color", { accentChroma: v })}
        />
        <Segmented
          label="Primary shade, light mode"
          value={c.linkLight}
          options={([500, 600, 700, 800] as Step[]).map((s) => ({ value: s, label: s }))}
          onChange={(v) => set("color", { linkLight: v })}
        />
        <Segmented
          label="Primary shade, dark mode"
          value={c.linkDark}
          options={([200, 300, 400, 500] as Step[]).map((s) => ({ value: s, label: s }))}
          onChange={(v) => set("color", { linkDark: v })}
        />
      </Section>
      <Section title="Contrast check" hint="WCAG AA needs 4.5:1 for body text. Adjust the primary shade if links fail.">
        <ContrastTable light={d.light} dark={d.dark} />
      </Section>
    </>,

    /* 4 — Supporting colors */
    <>
      <Section
        title="Status colors"
        hint="Used for callouts (note, tip, warning, caution) and inline states. Pick a hue for each; shades are chosen automatically so text always meets AA contrast."
      >
        {TONES.map((t) => (
          <div key={t} className="flex items-center gap-3">
            <ToneChip tone={t} light={d.lightX} dark={d.darkX} />
            <div className="min-w-0 flex-1">
              <Slider
                label={TONE_LABEL[t]}
                value={c.status[t]}
                min={0}
                max={360}
                step={1}
                format={(v) => `${v}°`}
                onChange={(v) => set("color", { status: { ...c.status, [t]: v } })}
              />
            </div>
          </div>
        ))}
        <Slider
          label="Vividness"
          value={c.statusChroma}
          min={0.04}
          max={0.22}
          step={0.005}
          format={(v) => v.toFixed(3)}
          onChange={(v) => set("color", { statusChroma: v })}
        />
        <div className="flex gap-2">
          <button
            onClick={() => set("color", { status: { ...DEFAULT_STATE.color.status }, statusChroma: DEFAULT_STATE.color.statusChroma })}
            className="rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs hover:border-zinc-500"
          >
            Classic hues
          </button>
          <button
            onClick={() => set("color", { statusChroma: Math.min(c.accentChroma, 0.16) })}
            className="rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs hover:border-zinc-500"
          >
            Match accent vividness
          </button>
        </div>
      </Section>
      <Section title="Highlight" hint="Background for <mark> and highlighted text. Derived from the warning hue.">
        <div className="flex gap-2 text-sm">
          <span className="rounded px-1.5" style={{ background: d.lightX.highlight.css, color: d.light.ink.css }}>
            highlighted (light)
          </span>
          <span className="rounded px-1.5" style={{ background: d.darkX.highlight.css, color: d.dark.ink.css }}>
            highlighted (dark)
          </span>
        </div>
      </Section>
      <Section
        title="Code highlighting"
        hint="Astro's built-in highlighter (Shiki) will read these colors through its css-variables theme, so code blocks follow light and dark mode."
      >
        <Segmented<SyntaxStyle>
          value={c.syntax}
          options={[
            { value: "colorful", label: "Colorful" },
            { value: "accent", label: "Accent only" },
            { value: "minimal", label: "Minimal" },
          ]}
          onChange={(v) => set("color", { syntax: v })}
        />
        <div className="grid grid-cols-2 gap-2">
          <CodeSwatches x={d.lightX} />
          <CodeSwatches x={d.darkX} />
        </div>
      </Section>
      <Section title="Contrast check">
        <SupportingContrast light={d.light} dark={d.dark} lightX={d.lightX} darkX={d.darkX} />
      </Section>
    </>,

    /* 5 — Shape & motion */
    <>
      <Section title="Corners & borders">
        <Slider label="Base radius" value={state.shape.radius} min={0} max={20} step={1} format={(v) => `${v}px`} onChange={(v) => set("shape", { radius: v })} />
        <div className="flex gap-2">
          {[0, 4, 8, 14].map((r) => (
            <button
              key={r}
              onClick={() => set("shape", { radius: r })}
              className={`h-10 flex-1 border-2 text-[10px] ${state.shape.radius === r ? "border-zinc-900" : "border-zinc-300"}`}
              style={{ borderRadius: r }}
            >
              {r}px
            </button>
          ))}
        </div>
        <Segmented
          label="Border width"
          value={state.shape.border}
          options={[
            { value: 1, label: "1px" },
            { value: 2, label: "2px" },
          ]}
          onChange={(v) => set("shape", { border: v })}
        />
        <Segmented
          label="Elevation"
          value={state.shape.shadow}
          options={[
            { value: "none", label: "Flat" },
            { value: "soft", label: "Soft" },
            { value: "crisp", label: "Offset" },
          ]}
          onChange={(v) => set("shape", { shadow: v })}
        />
      </Section>
      <Section title="Motion" hint="Hover the cards and buttons in the preview. Users who prefer reduced motion get no transitions.">
        <Slider label="Duration" value={state.motion.duration} min={80} max={400} step={10} format={(v) => `${v}ms`} onChange={(v) => set("motion", { duration: v })} />
        <Segmented
          label="Easing"
          value={state.motion.easing}
          options={[
            { value: "standard", label: "Standard" },
            { value: "snappy", label: "Snappy" },
            { value: "gentle", label: "Gentle" },
          ]}
          onChange={(v) => set("motion", { easing: v })}
        />
      </Section>
    </>,

    /* 6 — Export */
    <>
      <Section
        title="Save tokens"
        hint="This writes packages/tokens/tokens.css (a Tailwind v4 @theme) and packages/tokens/tokens.json (your decisions) into the project. Save as often as you like."
      >
        <button onClick={save} className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-700">
          Save to project
        </button>
        <div className="flex gap-2">
          <button
            onClick={() => navigator.clipboard.writeText(css).then(() => setSaveMsg("CSS copied to clipboard"))}
            className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs hover:border-zinc-500"
          >
            Copy CSS
          </button>
          <button
            onClick={() => {
              const blob = new Blob([css], { type: "text/css" });
              const a = document.createElement("a");
              a.href = URL.createObjectURL(blob);
              a.download = "tokens.css";
              a.click();
            }}
            className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs hover:border-zinc-500"
          >
            Download
          </button>
        </div>
        {saveMsg && <p className="text-xs text-zinc-600">{saveMsg}</p>}
      </Section>
      <Section title="Summary">
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
          <dt className="text-zinc-500">Headings</dt>
          <dd>{state.fonts.heading} {t.headingWeight}</dd>
          <dt className="text-zinc-500">Body</dt>
          <dd>{state.fonts.body}, {t.base}px / {t.leading}</dd>
          <dt className="text-zinc-500">UI</dt>
          <dd>{state.fonts.ui}</dd>
          <dt className="text-zinc-500">Code</dt>
          <dd>{state.fonts.mono}</dd>
          <dt className="text-zinc-500">Scale</dt>
          <dd>{t.ratio}{t.fluid ? ` (mobile ${t.mobileRatio})` : ""}, measure {t.measure}ch</dd>
          <dt className="text-zinc-500">Accent</dt>
          <dd>hue {c.accentHue}°, chroma {c.accentChroma}</dd>
          <dt className="text-zinc-500">Status</dt>
          <dd>{TONES.map((t) => `${t} ${c.status[t]}°`).join(", ")}</dd>
          <dt className="text-zinc-500">Code</dt>
          <dd>{c.syntax}</dd>
          <dt className="text-zinc-500">Shape</dt>
          <dd>{state.shape.radius}px radius, {state.shape.shadow} shadows</dd>
          <dt className="text-zinc-500">Motion</dt>
          <dd>{state.motion.duration}ms {state.motion.easing}</dd>
        </dl>
      </Section>
      <Section title="tokens.css">
        <pre className="max-h-[50vh] overflow-auto rounded-lg bg-zinc-950 p-3 font-mono text-[10.5px] leading-relaxed text-zinc-200">{css}</pre>
      </Section>
    </>,
  ];

  return (
    <div className="flex h-screen font-[system-ui] text-zinc-900">
      {/* Controls */}
      <aside className="flex w-[400px] shrink-0 flex-col border-r border-zinc-200 bg-zinc-50">
        <div className="border-b border-zinc-200 px-5 pt-4 pb-3">
          <div className="flex items-center justify-between">
            <h1 className="text-sm font-semibold">Design token wizard</h1>
            <div className="flex items-center gap-3 text-[11px]">
              {saved && dirty && (
                <button
                  onClick={() => confirm("Discard unsaved changes and go back to the saved tokens?") && setState(saved.state)}
                  className="text-zinc-500 hover:text-zinc-900"
                >
                  Revert to saved
                </button>
              )}
              <button
                onClick={() => confirm("Reset all choices to the Editorial preset? Your saved file is not touched until you save.") && setState(DEFAULT_STATE)}
                className="text-zinc-400 hover:text-zinc-700"
              >
                Reset
              </button>
            </div>
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px]" title={note}>
            <span className={`h-1.5 w-1.5 rounded-full ${dirty ? "bg-amber-500" : "bg-emerald-500"}`} />
            <span className="text-zinc-500">
              {dirty
                ? saved
                  ? "Unsaved changes (kept in this browser)"
                  : "Not saved to the project yet"
                : `Saved to project${saved?.at ? ` · ${new Date(saved.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : ""}`}
            </span>
          </div>
          <ol className="mt-3 flex gap-1">
            {STEP_NAMES.map((name, i) => (
              <li key={name} className="flex-1">
                <button onClick={() => setStep(i)} className="group w-full text-left" title={name}>
                  <div className={`h-1 rounded-full transition ${i <= step ? "bg-zinc-900" : "bg-zinc-200 group-hover:bg-zinc-300"}`} />
                  <div className={`mt-1 truncate text-[10px] ${i === step ? "font-medium text-zinc-900" : "text-zinc-400"}`}>{name}</div>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex-1 overflow-y-auto">{panels[step]}</div>
        <div className="flex justify-between gap-2 border-t border-zinc-200 bg-white px-5 py-3">
          <button
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
            className="rounded-lg px-3 py-1.5 text-sm text-zinc-600 hover:bg-zinc-100 disabled:opacity-30"
          >
            ← Back
          </button>
          {step < STEP_NAMES.length - 1 && (
            <button onClick={() => setStep(step + 1)} className="rounded-lg bg-zinc-900 px-4 py-1.5 text-sm text-white hover:bg-zinc-700">
              {STEP_NAMES[step + 1]} →
            </button>
          )}
        </div>
      </aside>

      {/* Preview */}
      <main className="flex min-w-0 flex-1 flex-col bg-zinc-200">
        <div className="flex items-center justify-between gap-3 border-b border-zinc-300 bg-zinc-100 px-4 py-2">
          <div className="w-56">
            <Segmented
              value={view}
              options={[
                { value: "article", label: "Article" },
                { value: "specimen", label: "Specimen" },
              ]}
              onChange={setView}
            />
          </div>
          <div className="flex gap-2">
            <div className="w-40">
              <Segmented
                value={viewport}
                options={[
                  { value: "desktop", label: "Desktop" },
                  { value: "mobile", label: "Mobile" },
                ]}
                onChange={setViewport}
              />
            </div>
            <div className="w-36">
              <Segmented
                value={mode}
                options={[
                  { value: "light", label: "☀︎ Light" },
                  { value: "dark", label: "☾ Dark" },
                ]}
                onChange={setMode}
              />
            </div>
          </div>
        </div>
        <div className="min-h-0 flex-1 p-4">
          <div className="h-full overflow-hidden rounded-xl shadow-xl ring-1 ring-black/5">
            {view === "article" ? (
              <Preview state={state} mode={mode} viewport={viewport} />
            ) : (
              <div className="mx-auto h-full transition-[max-width] duration-300" style={{ maxWidth: viewport === "mobile" ? 390 : "100%" }}>
                <Specimen state={state} mode={mode} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
