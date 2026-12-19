import type { Story, StoryDefault } from "@ladle/react";

export default { title: "Foundations / Tokens" } satisfies StoryDefault;

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const SEMANTIC = [
  ["paper", "bg-paper"],
  ["surface", "bg-surface"],
  ["ink", "bg-ink"],
  ["muted", "bg-muted"],
  ["line", "bg-line"],
  ["primary", "bg-primary"],
  ["primary-soft", "bg-primary-soft"],
  ["highlight", "bg-highlight"],
  ["info", "bg-info"],
  ["success", "bg-success"],
  ["warning", "bg-warning"],
  ["danger", "bg-danger"],
] as const;
const SIZES = ["text-5xl", "text-4xl", "text-3xl", "text-2xl", "text-xl", "text-lg", "text-base", "text-sm", "text-xs"];

const Label = ({ children }: { children: string }) => (
  <h2 className="mb-3 font-ui text-xs tracking-widest text-muted uppercase">{children}</h2>
);

export const Colors: Story = () => (
  <div className="space-y-8">
    <section>
      <Label>Semantic (switch the theme in the toolbar)</Label>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {SEMANTIC.map(([name, cls]) => (
          <div key={name} className="overflow-hidden rounded-md border border-line">
            <div className={`h-12 ${cls}`} />
            <div className="p-2 font-mono text-xs">{name}</div>
          </div>
        ))}
      </div>
    </section>
    {(["neutral", "accent"] as const).map((scale) => (
      <section key={scale}>
        <Label>{scale}</Label>
        <div className="grid grid-cols-11 gap-1">
          {STEPS.map((s) => (
            <div key={s}>
              <div className="h-12 rounded-sm border border-line" style={{ background: `var(--color-${scale}-${s})` }} />
              <div className="mt-1 font-mono text-[10px] text-muted">{s}</div>
            </div>
          ))}
        </div>
      </section>
    ))}
  </div>
);

export const Typography: Story = () => (
  <div className="space-y-4">
    {SIZES.map((cls, i) => (
      <div key={cls} className="flex items-baseline gap-4 border-b border-line pb-3">
        <code className="w-24 shrink-0 font-mono text-xs text-muted">{cls}</code>
        <span className={`${cls} ${i < 5 ? "font-heading" : ""}`}>
          {i < 5 ? "Quiet corners of the web" : "Body copy should feel effortless to read."}
        </span>
      </div>
    ))}
    <p className="font-ui text-sm text-muted">
      Families: <span className="font-heading">heading</span> · <span className="font-body">body</span> ·{" "}
      <span className="font-ui">ui</span> · <span className="font-mono">mono</span>
    </p>
  </div>
);

export const Prose: Story = () => (
  <article className="prose-article">
    <h1>Building a quiet corner of the internet</h1>
    <p>
      Every few years I rebuild my website. This time the goal was <em>words on a page</em> that load instantly, with{" "}
      <a href="#">a link</a>, some <code>inline code</code> and a <mark>highlighted phrase</mark>.
    </p>
    <h2>Static by default</h2>
    <blockquote>The best interface is the one that gets out of the way.</blockquote>
    <ul>
      <li>Markdown in content collections</li>
      <li>One stylesheet driven by tokens</li>
    </ul>
    <pre>
      <code>{"const greeting = \"hi\";"}</code>
    </pre>
  </article>
);

export const ShapeAndElevation: Story = () => (
  <div className="flex flex-wrap gap-4">
    {["rounded-xs", "rounded-sm", "rounded-md", "rounded-lg", "rounded-xl"].map((r) => (
      <div key={r} className={`flex h-20 w-28 items-end border border-line bg-surface p-2 font-mono text-xs ${r}`}>
        {r}
      </div>
    ))}
    {["shadow-sm", "shadow-md", "shadow-lg"].map((s) => (
      <div key={s} className={`flex h-20 w-28 items-end rounded-md bg-paper p-2 font-mono text-xs ${s}`}>
        {s}
      </div>
    ))}
  </div>
);
