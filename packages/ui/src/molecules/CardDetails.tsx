import type { ReactNode } from "react";

export interface CardDetailsProps {
  name: string;
  /** The whole card, in the usual card proportions. */
  image: string;
  /** Type, attribute, level and points in one line. */
  facts: string;
  /** The card text. */
  children: ReactNode;
}

/** A trading card up close: its picture beside the facts and the card text. Use inside <DeckEntry>. In print only the text shows. */
export function CardDetails({ name, image, facts, children }: CardDetailsProps) {
  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-6">
      <img src={image} alt={`Karte: ${name}`} width={268} height={391} loading="lazy" className="h-auto w-40 shrink-0 rounded-sm sm:w-48 print:hidden" />
      <div className="min-w-0">
        <p className="font-ui text-sm text-muted">{facts}</p>
        <div className="mt-2 font-body text-sm whitespace-pre-line text-ink">{children}</div>
      </div>
    </div>
  );
}
