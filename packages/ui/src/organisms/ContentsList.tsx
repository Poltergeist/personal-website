import type { ReactNode } from "react";
import { SmallCaps } from "../atoms/SmallCaps.tsx";

export interface ContentsListProps {
  /** <ContentsYear> groups, newest first. */
  children: ReactNode;
}

/** The contents page, with its title as the page heading: every article, grouped by year, like a book's table of contents. */
export function ContentsList({ children }: ContentsListProps) {
  return (
    <nav aria-labelledby="contents-title">
      <h1 id="contents-title" className="text-3xl">
        Contents
      </h1>
      <div className="mt-8 flex flex-col gap-10">{children}</div>
    </nav>
  );
}

export interface ContentsYearProps {
  year: number;
  /** <ContentsEntry> items, newest first. */
  children: ReactNode;
}

/** One year of the contents page. */
export function ContentsYear({ year, children }: ContentsYearProps) {
  return (
    <section aria-label={String(year)}>
      <h2 className="border-b border-line pb-1">
        <SmallCaps>{year}</SmallCaps>
      </h2>
      <ol className="mt-1">{children}</ol>
    </section>
  );
}
