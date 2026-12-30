import type { Story, StoryDefault } from "@ladle/react";
import { Sidenote } from "./Sidenote.tsx";

export default { title: "Atoms / Sidenote" } satisfies StoryDefault;

export const InParagraph: Story = () => (
  <p className="max-w-measure">
    Books solved this centuries ago
    <Sidenote n={1}>
      Printed marginalia are older than footnotes, which only became common in the <em>eighteenth</em> century.
    </Sidenote>{" "}
    with size, italics, small caps and a few rules. Narrow the window and the note closes behind its number.
  </p>
);
