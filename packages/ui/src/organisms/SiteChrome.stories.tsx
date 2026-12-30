import type { Story, StoryDefault } from "@ladle/react";
import { NavLink } from "../atoms/NavLink.tsx";
import { ThemeToggle } from "../atoms/ThemeToggle.tsx";
import { SiteFooter } from "./SiteFooter.tsx";
import { SiteHeader } from "./SiteHeader.tsx";

export default { title: "Organisms / Site header and footer" } satisfies StoryDefault;

export const Header: Story = () => (
  <SiteHeader homeHref="#">
    <NavLink href="#" current>
      Contents
    </NavLink>
    <NavLink href="#">RSS</NavLink>
    <ThemeToggle />
  </SiteHeader>
);

export const Footer: Story = () => (
  <SiteFooter>
    <span>© 2026 Sp3c1</span>
    <NavLink href="#">RSS</NavLink>
  </SiteFooter>
);
