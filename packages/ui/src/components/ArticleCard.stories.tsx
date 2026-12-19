import type { Story, StoryDefault } from "@ladle/react";
import { ArticleCard } from "./ArticleCard.tsx";

export default { title: "Components / ArticleCard" } satisfies StoryDefault;

const posts = [
  { tag: "Design", title: "Choosing a type scale", description: "Modular ratios, fluid sizes, and when to break the rules." },
  { tag: "Tooling", title: "Content collections in practice", description: "Typed frontmatter and why it saves you later." },
  { tag: "Notes", title: "Dark mode without the flash", description: "A tiny inline script and color-scheme done right." },
];

export const Grid: Story = () => (
  <div className="grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {posts.map((p) => (
      <ArticleCard key={p.title} href="#" meta="Dec 19, 2026 · 6 min read" {...p} />
    ))}
  </div>
);

export const Minimal: Story = () => (
  <div className="max-w-sm">
    <ArticleCard href="#" title="Just a title" />
  </div>
);
