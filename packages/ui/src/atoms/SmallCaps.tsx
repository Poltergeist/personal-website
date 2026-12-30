import type { ReactNode } from "react";
import { cx } from "../cx.ts";

export interface SmallCapsProps {
  children: ReactNode;
  /** muted for datelines and labels, accent for kickers. */
  tone?: "muted" | "accent";
}

/** Real small caps in the body face, with old-style figures: kickers, datelines, labels. */
export function SmallCaps({ children, tone = "muted" }: SmallCapsProps) {
  return (
    <span className={cx("font-body text-base small-caps", tone === "accent" ? "text-primary" : "text-muted")}>
      {children}
    </span>
  );
}
