import type { Story, StoryDefault } from "@ladle/react";
import { SmallCaps } from "./SmallCaps.tsx";

export default { title: "Atoms / SmallCaps" } satisfies StoryDefault;

export const Tones: Story = () => (
  <div className="flex flex-col gap-3">
    <SmallCaps tone="accent">Typography</SmallCaps>
    <SmallCaps>30 December 2026 · 8 min read</SmallCaps>
  </div>
);
