import type { Story, StoryDefault } from "@ladle/react";
import { ThemeToggle } from "./ThemeToggle.tsx";

export default { title: "Components / ThemeToggle" } satisfies StoryDefault;

export const Default: Story = () => (
  <div className="space-y-3">
    <ThemeToggle />
    <p className="text-sm text-muted">Cycles Auto → Light → Dark. Ladle's own theme switch also works.</p>
  </div>
);
