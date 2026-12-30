import type { ReactNode } from "react";
import { cx } from "../cx.ts";

export interface NavLinkProps {
  href: string;
  children: ReactNode;
  /** The page this link points to is the one being shown. */
  current?: boolean;
}

/** Quiet link for the site header and footer. */
export function NavLink({ href, children, current = false }: NavLinkProps) {
  return (
    <a
      href={href}
      aria-current={current ? "page" : undefined}
      className={cx(
        "font-ui text-sm underline-offset-4 transition hover:text-ink",
        current ? "text-ink underline" : "text-muted no-underline",
      )}
    >
      {children}
    </a>
  );
}
