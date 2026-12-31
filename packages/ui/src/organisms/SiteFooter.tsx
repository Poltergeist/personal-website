import type { ReactNode } from "react";

export interface SiteFooterProps {
  /** Small print and <NavLink>s. */
  children: ReactNode;
}

/** Quiet site footer: a hairline, then the small print. */
export function SiteFooter({ children }: SiteFooterProps) {
  return (
    <footer className="border-t border-line px-5 print:hidden">
      {/* The measure is in ch of the body face, so it is set here and the small print goes inside. */}
      <div className="mx-auto max-w-measure py-8">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 font-ui text-sm text-muted">{children}</div>
      </div>
    </footer>
  );
}
