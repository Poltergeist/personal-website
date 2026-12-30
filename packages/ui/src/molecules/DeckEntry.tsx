import type { ReactNode } from "react";

export interface DeckEntryProps {
  /** Copies in the deck. */
  count: number;
  name: string;
  /** Short kind at the end of the line: "Effekt", "Synchro", "Schnell". */
  label: string;
  /** Small picture of the card. */
  thumbnail: string;
  /** <CardDetails>, shown when the line is opened. */
  children: ReactNode;
}

/**
 * One card of a decklist: copies, picture, name, a dotted leader to the kind. Opens to
 * show the card up close (native <details>, no script). Use inside <DeckSection>.
 */
export function DeckEntry({ count, name, label, thumbnail, children }: DeckEntryProps) {
  return (
    <li>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center gap-3 py-1.5">
          <span className="w-4 shrink-0 font-body text-base tabular-nums text-muted">{count}</span>
          <img src={thumbnail} alt="" width={268} height={391} loading="lazy" className="h-auto w-10 shrink-0 rounded-sm" />
          <span className="min-w-0 flex-1 font-heading text-base text-ink transition sm:flex-initial sm:text-lg group-open:text-primary group-hover:text-primary">
            {name}
          </span>
          <span aria-hidden className="hidden min-w-4 flex-1 border-b-2 border-dotted border-line sm:block" />
          <span className="shrink-0 font-body text-sm text-muted">{label}</span>
          <span aria-hidden className="w-3 shrink-0 text-center font-ui text-sm text-muted">
            <span className="group-open:hidden">+</span>
            <span className="hidden group-open:inline">−</span>
          </span>
        </summary>
        <div className="pt-2 pb-6 pl-7">{children}</div>
      </details>
    </li>
  );
}
