import type { Story, StoryDefault } from "@ladle/react";
import { ArticleHeader } from "./ArticleHeader.tsx";

export default { title: "Organisms / ArticleHeader" } satisfies StoryDefault;

export const Default: Story = () => (
  <div className="max-w-measure">
    <ArticleHeader
      topic="Design"
      title="Notes on a quiet website"
      dek="Most personal sites shout. I wanted one that reads like a book."
      date={new Date("2026-12-30")}
      readingTime={7}
    />
  </div>
);

export const LongTitle: Story = () => (
  <div className="max-w-measure">
    <ArticleHeader
      topic="Writing"
      title="Why every essay I write starts with what somebody else said"
      dek="A borrowed structure, and what it does to an argument."
      date={new Date("2026-11-04")}
      readingTime={12}
    />
  </div>
);
