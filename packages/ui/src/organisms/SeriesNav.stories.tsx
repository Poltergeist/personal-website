import type { Story, StoryDefault } from "@ladle/react";
import { SeriesNav, SeriesPart } from "./SeriesNav.tsx";

export default { title: "Organisms / SeriesNav" } satisfies StoryDefault;

export const MiddlePart: Story = () => (
  <div className="max-w-measure">
    <SeriesNav name="Building a quiet website" part={2} total={3}>
      <SeriesPart href="#">Choosing the type</SeriesPart>
      <SeriesPart>Notes on a quiet website</SeriesPart>
      <SeriesPart href="#">Shipping it</SeriesPart>
    </SeriesNav>
  </div>
);
