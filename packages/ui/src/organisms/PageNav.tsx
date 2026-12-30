import type { ReactNode } from "react";
import { SmallCaps } from "../atoms/SmallCaps.tsx";

export interface PageNavProps {
  /** Name of the navigation for screen readers, in the page's language: "Auf dieser Seite". */
  label: string;
  /** <PageNavGroup> items in page order. */
  children: ReactNode;
}

/** Jump links to the parts of a long page, placed below its header. */
export function PageNav({ label, children }: PageNavProps) {
  return (
    <nav aria-label={label} className="flex flex-col gap-3">
      {children}
    </nav>
  );
}

export interface PageNavGroupProps {
  title: string;
  /** <PageNavLink> items. */
  children: ReactNode;
}

/** One part of the page, with links to its sections. */
export function PageNavGroup({ title, children }: PageNavGroupProps) {
  return (
    <div>
      <p>
        <SmallCaps>{title}</SmallCaps>
      </p>
      <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm">{children}</ul>
    </div>
  );
}

export interface PageNavLinkProps {
  /** An anchor on the same page: "#monster". */
  href: string;
  children: ReactNode;
}

/** A link to one section of the page. */
export function PageNavLink({ href, children }: PageNavLinkProps) {
  return (
    <li>
      <a href={href} className="text-primary underline underline-offset-4">
        {children}
      </a>
    </li>
  );
}
