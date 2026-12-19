import type { ReactNode } from "react";
import { cx } from "../cx.ts";

export interface TagProps {
  children: ReactNode;
  href?: string;
}

/** Small label for topics and categories. */
export function Tag({ children, href }: TagProps) {
  const classes = cx(
    "inline-block rounded-sm bg-primary-soft px-2 py-0.5 font-ui text-xs text-ink no-underline",
    href && "transition hover:bg-primary hover:text-primary-fg",
  );
  return href ? (
    <a href={href} className={classes}>
      {children}
    </a>
  ) : (
    <span className={classes}>{children}</span>
  );
}
