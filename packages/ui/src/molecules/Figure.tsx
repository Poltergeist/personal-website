import type { ReactNode } from "react";

export interface FigureProps {
  caption: ReactNode;
  /** The image, diagram or table. Images need alt text. */
  children: ReactNode;
}

/** An image or diagram with a caption in the small-print face. */
export function Figure({ caption, children }: FigureProps) {
  return (
    <figure>
      {children}
      <figcaption className="mt-3 font-ui text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
