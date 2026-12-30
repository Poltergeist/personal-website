import type { ReactNode } from "react";

export interface SiteHeaderProps {
  /** Link target of the site name: the home page, including any base path. */
  homeHref: string;
  /** <NavLink>s and the <ThemeToggle>. */
  children: ReactNode;
}

/** Quiet site header: the name, linking home, and the navigation. */
export function SiteHeader({ homeHref, children }: SiteHeaderProps) {
  return (
    <header className="border-b border-line px-5">
      <div className="mx-auto flex max-w-measure items-center justify-between gap-4 py-4">
        <a href={homeHref} className="font-heading text-xl text-ink no-underline">
          Sp3c1
        </a>
        <nav aria-label="Site" className="flex items-center gap-5 print:hidden">
          {children}
        </nav>
      </div>
    </header>
  );
}
