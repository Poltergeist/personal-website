import type { ReactNode } from "react";
import { DateTime } from "../atoms/DateTime.tsx";
import { SmallCaps } from "../atoms/SmallCaps.tsx";

export interface DeckHeaderProps {
  title: string;
  /** One-sentence italic subtitle. */
  dek: string;
  /** When the list was last changed. */
  date: Date;
  /** Size of the deck: "Main Deck 40 · Extra Deck 15". */
  children: ReactNode;
}

/** Top of a German decklist page. Matches ArticleHeader, with the deck size in place of the reading time. */
export function DeckHeader({ title, dek, date, children }: DeckHeaderProps) {
  return (
    <header>
      <p>
        <SmallCaps tone="accent">Yu-Gi-Oh! Deck</SmallCaps>
      </p>
      <h1 className="mt-3 text-4xl">{title}</h1>
      <p className="mt-5 text-lg italic text-muted">{dek}</p>
      <p className="mt-6 flex flex-wrap justify-between gap-x-6 border-b border-line pb-3">
        <SmallCaps>{children}</SmallCaps>
        <SmallCaps>
          Stand <DateTime date={date} language="de" />
        </SmallCaps>
      </p>
    </header>
  );
}
