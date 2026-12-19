import { cx } from "../cx.ts";
import { Tag } from "./Tag.tsx";

export interface ArticleCardProps {
  title: string;
  href: string;
  description?: string;
  tag?: string;
  /** e.g. "Dec 19, 2026 · 7 min read" */
  meta?: string;
  className?: string;
}

/** Teaser for an article in lists and "keep reading" sections. */
export function ArticleCard({ title, href, description, tag, meta, className }: ArticleCardProps) {
  return (
    <a
      href={href}
      className={cx(
        "group block rounded-lg border border-line bg-paper p-5 text-ink no-underline shadow-sm",
        "transition hover:-translate-y-0.5 hover:shadow-lg",
        className,
      )}
    >
      {tag && <Tag>{tag}</Tag>}
      <h3 className="mt-2 font-heading text-lg">{title}</h3>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      {meta && <p className="mt-3 font-ui text-xs text-muted">{meta}</p>}
    </a>
  );
}
