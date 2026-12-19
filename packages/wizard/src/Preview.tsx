import { useMemo } from "react";
import { stack } from "./fonts.ts";
import {
  derive,
  EASINGS,
  modeVars,
  radii,
  shadows,
  TONES,
  sizeValue,
  typeScale,
  type WizardState,
} from "./tokens.ts";

interface Props {
  state: WizardState;
  mode: "light" | "dark";
  viewport: "desktop" | "mobile";
}

/** Builds a stylesheet scoped to `.pv` mirroring what tokens.css will do on the real site. */
function previewCss(s: WizardState, mode: "light" | "dark") {
  const d = derive(s);
  const scale = typeScale(s.type);
  const rad = radii(s.shape.radius);
  const sh = shadows(s.shape.shadow);
  const vars: Record<string, string> = {
    ...modeVars(d, mode),
    "--font-heading": stack(s.fonts.heading),
    "--font-body": stack(s.fonts.body),
    "--font-ui": stack(s.fonts.ui),
    "--font-mono": stack(s.fonts.mono),
    "--ease": EASINGS[s.motion.easing],
    "--dur": `${s.motion.duration}ms`,
    "--b": `${s.shape.border}px`,
  };
  for (const st of scale) vars[`--text-${st.name}`] = sizeValue(st, "cqi");
  for (const st of scale) vars[`--lh-${st.name}`] = String(st.lh);
  for (const [k, v] of Object.entries(rad)) vars[`--radius-${k}`] = v;
  for (const [k, v] of Object.entries(sh)) vars[`--shadow-${k}`] = v;
  const decl = Object.entries(vars)
    .map(([k, v]) => `${k}:${v};`)
    .join("");
  const t = s.type;
  return `
.pv{${decl}background:var(--paper);color:var(--ink);font-family:var(--font-body);font-size:var(--text-base);line-height:${t.leading};color-scheme:${mode};-webkit-font-smoothing:antialiased;transition:background-color var(--dur) var(--ease),color var(--dur) var(--ease)}
.pv *{box-sizing:border-box}
.pv .ui{font-family:var(--font-ui)}
.pv .wrap{max-width:${t.measure}ch;margin-inline:auto;padding-inline:1.25rem}
.pv .wide{max-width:min(64rem,100%);margin-inline:auto;padding-inline:1.25rem}
.pv header.site{border-bottom:var(--b) solid var(--line);font-family:var(--font-ui);font-size:var(--text-sm)}
.pv header.site .wide{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding-block:1rem}
.pv header.site nav{display:flex;gap:1.25rem;color:var(--muted)}
.pv header.site nav a{color:inherit;text-decoration:none;transition:color var(--dur) var(--ease)}
.pv header.site nav a:hover{color:var(--ink)}
.pv .logo{font-family:var(--font-heading);font-weight:${t.headingWeight};font-size:var(--text-lg);letter-spacing:${t.headingTracking}em;color:var(--ink)}
.pv h1,.pv h2,.pv h3{font-family:var(--font-heading);font-weight:${t.headingWeight};letter-spacing:${t.headingTracking}em;text-wrap:balance;margin:0}
.pv h1{font-size:var(--text-4xl);line-height:var(--lh-4xl)}
.pv h2{font-size:var(--text-2xl);line-height:var(--lh-2xl);margin-top:2em}
.pv h3{font-size:var(--text-xl);line-height:var(--lh-xl);margin-top:1.6em}
.pv article > * + *{margin-top:${t.flow}em}
.pv article h2 + *,.pv article h3 + *{margin-top:.6em}
.pv p,.pv li{text-wrap:pretty;margin-block:0}
.pv .meta{font-family:var(--font-ui);font-size:var(--text-sm);color:var(--muted);display:flex;gap:.6em;flex-wrap:wrap;align-items:center}
.pv .tag{font-family:var(--font-ui);font-size:var(--text-xs);background:var(--primary-soft);color:var(--ink);padding:.15em .6em;border-radius:var(--radius-sm)}
.pv .lede{font-size:var(--text-lg);color:var(--muted)}
.pv a.link{color:var(--primary);text-decoration:underline;text-decoration-thickness:.06em;text-underline-offset:.18em;transition:text-decoration-thickness var(--dur) var(--ease)}
.pv a.link:hover{text-decoration-thickness:.14em}
.pv code{font-family:var(--font-mono);font-size:.875em}
.pv :not(pre)>code{background:var(--surface);border:var(--b) solid var(--line);border-radius:var(--radius-xs);padding:.1em .3em}
.pv pre{background:var(--surface);border:var(--b) solid var(--line);border-radius:var(--radius-md);padding:1em 1.25em;overflow-x:auto;line-height:1.55;font-size:var(--text-sm)}
.pv pre code{font-size:inherit}
.pv pre{background:var(--astro-code-background);color:var(--astro-code-foreground)}
.pv .t-k{color:var(--astro-code-token-keyword)}.pv .t-s{color:var(--astro-code-token-string)}.pv .t-f{color:var(--astro-code-token-function)}
.pv .t-n{color:var(--astro-code-token-constant)}.pv .t-p{color:var(--astro-code-token-parameter)}.pv .t-u{color:var(--astro-code-token-punctuation)}
.pv .t-c{color:var(--astro-code-token-comment);font-style:italic}
.pv mark{background:var(--highlight);color:var(--ink);padding:0 .15em;border-radius:var(--radius-xs)}
.pv blockquote{margin:0;border-left:max(2px,calc(var(--b)*2)) solid var(--primary);padding-left:1.25em;font-style:italic;color:var(--muted)}
.pv ul{padding-left:1.25em;margin:0}.pv li+li{margin-top:.35em}
.pv .callouts>*+*{margin-top:.75rem}
.pv .callout{--tone:var(--info);--tone-soft:var(--info-soft);background:var(--tone-soft);border-left:max(3px,calc(var(--b)*2)) solid var(--tone);border-radius:var(--radius-md);padding:.9em 1.15em;font-size:var(--text-sm)}
.pv .callout-title{color:var(--tone);font-family:var(--font-ui);font-weight:600;margin-bottom:.25em}
${TONES.map((t) => `.pv .callout[data-tone=${t}]{--tone:var(--${t});--tone-soft:var(--${t}-soft)}`).join("\n")}
.pv figure{margin:0}
.pv .img{aspect-ratio:16/8;border-radius:var(--radius-md);background:linear-gradient(135deg,var(--primary-soft),var(--surface) 60%,var(--line));border:var(--b) solid var(--line)}
.pv figcaption{font-family:var(--font-ui);font-size:var(--text-sm);color:var(--muted);margin-top:.5em}
.pv .btns{display:flex;gap:.75rem;flex-wrap:wrap}
.pv .btn{font-family:var(--font-ui);font-size:var(--text-sm);font-weight:600;padding:.6em 1.1em;border-radius:var(--radius-md);border:var(--b) solid transparent;cursor:pointer;transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease),background-color var(--dur) var(--ease)}
.pv .btn:hover{transform:translateY(-1px);box-shadow:var(--shadow-md)}
.pv .btn:active{transform:translateY(0);box-shadow:var(--shadow-sm)}
.pv .btn.primary{background:var(--primary);color:var(--primary-fg)}
.pv .btn.ghost{background:transparent;color:var(--ink);border-color:var(--line)}
.pv .btn:focus-visible{outline:2px solid var(--primary);outline-offset:2px}
.pv hr{border:0;border-top:var(--b) solid var(--line);margin-block:3rem}
.pv .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(14rem,1fr));gap:1rem}
.pv .card{background:var(--paper);border:var(--b) solid var(--line);border-radius:var(--radius-lg);padding:1.1rem 1.2rem;box-shadow:var(--shadow-sm);transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease);cursor:pointer}
.pv .card:hover{transform:translateY(-3px);box-shadow:var(--shadow-lg)}
.pv .card h3{font-size:var(--text-lg);line-height:var(--lh-lg);margin:.4em 0 .3em}
.pv .card p{font-size:var(--text-sm);color:var(--muted)}
.pv .island{background:var(--surface);border:var(--b) solid var(--line);border-radius:var(--radius-lg);padding:1rem 1.25rem;font-family:var(--font-ui);font-size:var(--text-sm)}
.pv .island input[type=range]{width:100%;accent-color:var(--primary)}
.pv footer{border-top:var(--b) solid var(--line);font-family:var(--font-ui);font-size:var(--text-sm);color:var(--muted);padding-block:2rem;margin-top:4rem}
`;
}

export default function Preview({ state, mode, viewport }: Props) {
  const css = useMemo(() => previewCss(state, mode), [state, mode]);
  return (
    <div
      className="mx-auto h-full overflow-hidden transition-[max-width] duration-300"
      style={{ maxWidth: viewport === "mobile" ? 390 : "100%" }}
    >
      <style>{css}</style>
      <div className="pv h-full overflow-y-auto" style={{ containerType: "inline-size" }}>
        <header className="site">
          <div className="wide">
            <span className="logo">Field notes</span>
            <nav>
              <a href="#">Articles</a>
              <a href="#">Projects</a>
              <a href="#">About</a>
            </nav>
          </div>
        </header>

        <main className="wrap" style={{ paddingTop: "3.5rem" }}>
          <article>
            <div className="meta">
              <span className="tag">Astro</span>
              <span>December 19, 2026</span>
              <span aria-hidden>·</span>
              <span>7 min read</span>
            </div>
            <h1>Building a quiet corner of the internet</h1>
            <p className="lede">
              Why I traded the feed for a small, fast, hand-made site, and what I learned about
              typography along the way.
            </p>
            <p>
              Every few years I rebuild my website. This time the goal was different: no tracking,
              no infinite scroll, just <em>words on a page</em> that load instantly. Astro made this
              almost boring, which is <strong>exactly the point</strong>. You can read more in the{" "}
              <a className="link" href="#">
                islands architecture docs
              </a>
              .
            </p>
            <p>
              The default output is <mark>static HTML</mark>. Interactivity is opt-in: a component only ships
              JavaScript when you add a <code>client:visible</code> directive.
            </p>

            <h2>Static by default, interactive on purpose</h2>
            <p>
              Most of an article never needs JavaScript. But sometimes a small widget explains an
              idea better than three paragraphs could, like this one:
            </p>
            <div className="island">
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".5rem" }}>
                <b>Interactive island</b>
                <span style={{ color: "var(--muted)" }}>client:visible</span>
              </div>
              <input type="range" defaultValue={60} aria-label="Demo slider" />
            </div>
            <pre>
              <code>
                <span className="t-c">{"// Smooth a series with a moving average"}</span>
                {"\n"}
                <span className="t-k">import</span> <span className="t-u">{"{"}</span> clamp <span className="t-u">{"}"}</span>{" "}
                <span className="t-k">from</span> <span className="t-s">{'"./math.ts"'}</span>
                <span className="t-u">;</span>
                {"\n\n"}
                <span className="t-k">export function</span> <span className="t-f">smooth</span>
                <span className="t-u">(</span>
                <span className="t-p">points</span>
                <span className="t-u">:</span> <span className="t-f">number</span>
                <span className="t-u">[],</span> <span className="t-p">size</span> <span className="t-u">=</span>{" "}
                <span className="t-n">3</span>
                <span className="t-u">) {"{"}</span>
                {"\n  "}
                <span className="t-k">return</span> points<span className="t-u">.</span>
                <span className="t-f">map</span>
                <span className="t-u">((</span>
                <span className="t-p">_</span>
                <span className="t-u">,</span> <span className="t-p">i</span>
                <span className="t-u">) =&gt;</span> <span className="t-f">clamp</span>
                <span className="t-u">(</span>i <span className="t-u">-</span> size<span className="t-u">,</span>{" "}
                <span className="t-n">0</span>
                <span className="t-u">,</span> <span className="t-n">Infinity</span>
                <span className="t-u">));</span>
                {"\n"}
                <span className="t-u">{"}"}</span>
              </code>
            </pre>

            <blockquote>
              “The best interface is the one that gets out of the way of the reader.”
            </blockquote>

            <h3>What I kept</h3>
            <ul>
              <li>Markdown files in a content collection, typed with a schema.</li>
              <li>A single stylesheet driven by design tokens.</li>
              <li>An RSS feed, because some habits are worth keeping.</li>
            </ul>

            <div className="callouts">
              <aside className="callout" data-tone="info">
                <p className="callout-title">Note</p>
                <p>Fonts are self-hosted, so there are no third-party requests on page load.</p>
              </aside>
              <aside className="callout" data-tone="success">
                <p className="callout-title">Tip</p>
                <p>Use <code>client:visible</code> for islands below the fold.</p>
              </aside>
              <aside className="callout" data-tone="warning">
                <p className="callout-title">Warning</p>
                <p>Large islands still cost JavaScript. Measure before you ship.</p>
              </aside>
              <aside className="callout" data-tone="danger">
                <p className="callout-title">Caution</p>
                <p>This API was removed in the next major version.</p>
              </aside>
            </div>

            <figure>
              <div className="img" role="img" aria-label="Placeholder illustration" />
              <figcaption>Figure 1. A placeholder where a diagram would go.</figcaption>
            </figure>

            <p>
              If you made it this far, thank you. Subscribe if you want to hear when the next one
              is out.
            </p>
            <div className="btns">
              <button className="btn primary">Subscribe via RSS</button>
              <button className="btn ghost">All articles</button>
            </div>
          </article>
        </main>

        <div className="wide" style={{ marginTop: "4rem" }}>
          <hr />
          <p className="meta" style={{ marginBottom: "1rem" }}>
            Keep reading
          </p>
          <div className="cards">
            {[
              ["Design", "Choosing a type scale", "Modular ratios, fluid sizes, and when to break the rules."],
              ["Tooling", "Content collections in practice", "Typed frontmatter and why it saves you later."],
              ["Notes", "Dark mode without the flash", "A tiny inline script and color-scheme done right."],
            ].map(([tag, title, desc]) => (
              <div className="card" key={title}>
                <span className="tag">{tag}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <footer>
          <div className="wide">© 2026 · Built with Astro · RSS</div>
        </footer>
      </div>
    </div>
  );
}
