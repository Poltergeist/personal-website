import type { Story, StoryDefault } from "@ladle/react";
import { NavLink } from "./NavLink.tsx";

export default { title: "Atoms / NavLink" } satisfies StoryDefault;

export const States: Story = () => (
  <div className="flex gap-4">
    <NavLink href="#" current>
      Contents
    </NavLink>
    <NavLink href="#">About</NavLink>
    <NavLink href="#">RSS</NavLink>
  </div>
);
