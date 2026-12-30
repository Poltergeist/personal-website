import type { Story, StoryDefault } from "@ladle/react";
import { DateTime } from "./DateTime.tsx";

export default { title: "Atoms / DateTime" } satisfies StoryDefault;

const date = new Date("2026-12-30");

export const Formats: Story = () => (
  <div className="flex flex-col gap-2">
    <p>
      Full: <DateTime date={date} />
    </p>
    <p>
      Day: <DateTime date={date} format="day" />
    </p>
  </div>
);
