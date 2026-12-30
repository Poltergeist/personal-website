import type { ReactNode } from "react";
import { SmallCaps } from "../atoms/SmallCaps.tsx";

export interface SeriesNavProps {
  name: string;
  /** Which part is being read, counted from 1. */
  part: number;
  total: number;
  /** <SeriesPart> items in reading order. */
  children: ReactNode;
}

/** Shows where an article sits in its series, with links to the other parts. */
export function SeriesNav({ name, part, total, children }: SeriesNavProps) {
  return (
    <nav aria-label={`Series: ${name}`} className="border-y border-line py-5">
      <p>
        <SmallCaps>
          Part {part} of {total}
        </SmallCaps>
      </p>
      <p className="font-heading text-lg">{name}</p>
      <ol className="mt-2 list-decimal pl-6 text-sm">{children}</ol>
    </nav>
  );
}

export interface SeriesPartProps {
  /** Leave out for the part being read. */
  href?: string;
  children: ReactNode;
}

/** One article of a series. */
export function SeriesPart({ href, children }: SeriesPartProps) {
  return (
    <li className="py-1 text-muted">
      {href ? (
        <a href={href} className="text-primary underline underline-offset-4">
          {children}
        </a>
      ) : (
        <span aria-current="page" className="italic text-ink">
          {children}
        </span>
      )}
    </li>
  );
}
