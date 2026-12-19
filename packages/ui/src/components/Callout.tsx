import type { ReactNode } from "react";
import { cx } from "../cx.ts";

export type CalloutTone = "info" | "success" | "warning" | "danger";

const TONES: Record<CalloutTone, { box: string; title: string; label: string }> = {
  info: { box: "bg-info-soft border-info", title: "text-info", label: "Note" },
  success: { box: "bg-success-soft border-success", title: "text-success", label: "Tip" },
  warning: { box: "bg-warning-soft border-warning", title: "text-warning", label: "Warning" },
  danger: { box: "bg-danger-soft border-danger", title: "text-danger", label: "Caution" },
};

export interface CalloutProps {
  tone?: CalloutTone;
  /** Defaults to Note / Tip / Warning / Caution. */
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Highlighted aside for notes, tips and warnings inside an article. */
export function Callout({ tone = "info", title, children, className }: CalloutProps) {
  const t = TONES[tone];
  return (
    <aside className={cx("rounded-md border-l-4 px-5 py-4 text-sm", t.box, className)}>
      <p className={cx("mb-1 font-ui font-semibold", t.title)}>{title ?? t.label}</p>
      <div className="space-y-2">{children}</div>
    </aside>
  );
}
