import { useEffect } from "react";
import type { Story, StoryDefault } from "@ladle/react";
import { setupThemeToggle } from "../setupThemeToggle.ts";
import { ThemeToggle } from "./ThemeToggle.tsx";

export default { title: "Atoms / ThemeToggle" } satisfies StoryDefault;

let ready = false;

export const Default: Story = () => {
  useEffect(() => {
    if (!ready) setupThemeToggle();
    ready = true;
  }, []);
  return (
    <div className="space-y-3">
      <ThemeToggle />
      <p className="text-sm text-muted">Cycles Auto → Light → Dark. Ladle's own theme switch also works.</p>
    </div>
  );
};
