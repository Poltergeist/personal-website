import type { Story, StoryDefault } from "@ladle/react";
import { Figure } from "./Figure.tsx";

export default { title: "Molecules / Figure" } satisfies StoryDefault;

export const Default: Story = () => (
  <div className="max-w-measure">
    <Figure caption="The type scale: each step is a third larger than the last.">
      <svg viewBox="0 0 600 160" role="img" aria-label="Five bars, each taller than the one before" className="w-full text-primary">
        {[28, 38, 50, 67, 89].map((h, i) => (
          <rect key={h} x={i * 120 + 10} y={140 - h} width="90" height={h} fill="currentColor" />
        ))}
      </svg>
    </Figure>
  </div>
);
