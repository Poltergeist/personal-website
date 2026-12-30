import type { Story, StoryDefault } from "@ladle/react";
import { PullQuote } from "./PullQuote.tsx";

export default { title: "Atoms / PullQuote" } satisfies StoryDefault;

export const Default: Story = () => (
  <div className="max-w-measure">
    <PullQuote>If the site works, you will not notice the design at all.</PullQuote>
  </div>
);
