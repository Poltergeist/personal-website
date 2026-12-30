import type { ReactNode } from "react";
import { SmallCaps } from "../atoms/SmallCaps.tsx";

export interface DeckSectionProps {
  /** Anchor for jump links: "monster". */
  id: string;
  title: string;
  /** Cards in this section, copies included. */
  count: number;
  /** <DeckEntry> items. */
  children: ReactNode;
}

/** One part of a decklist, such as the monsters or the Extra Deck. */
export function DeckSection({ id, title, count, children }: DeckSectionProps) {
  return (
    <section id={id} aria-label={title}>
      <h2 className="flex justify-between border-b border-line pb-1">
        <SmallCaps>{title}</SmallCaps>
        <SmallCaps>{count}</SmallCaps>
      </h2>
      <ul className="mt-1">{children}</ul>
    </section>
  );
}
