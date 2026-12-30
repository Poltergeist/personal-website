import type { ReactNode } from "react";

export interface PullQuoteProps {
  /** A sentence repeated from the article. */
  children: ReactNode;
}

/**
 * A sentence lifted out of the article, between a strong rule and a hairline.
 * Hidden from screen readers, because it repeats the text. At most one or two per article.
 */
export function PullQuote({ children }: PullQuoteProps) {
  return (
    <aside aria-hidden className="border-t-2 border-b border-t-ink border-b-line py-5 font-heading text-xl italic text-ink">
      {children}
    </aside>
  );
}
