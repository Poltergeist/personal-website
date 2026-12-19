import type { Story, StoryDefault } from "@ladle/react";
import { Tag } from "./Tag.tsx";

export default { title: "Components / Tag" } satisfies StoryDefault;

export const Tags: Story = () => (
  <div className="flex gap-2">
    <Tag>Astro</Tag>
    <Tag href="#">Linked tag</Tag>
  </div>
);
