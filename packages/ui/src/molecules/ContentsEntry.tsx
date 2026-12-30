import { DateTime } from "../atoms/DateTime.tsx";
import { SmallCaps } from "../atoms/SmallCaps.tsx";
import { readingTimeLabel } from "../format.ts";

export interface ContentsEntryProps {
  title: string;
  href: string;
  date: Date;
  topic: string;
  /** Minutes. */
  readingTime: number;
}

/**
 * One line of the contents page: title, a dotted leader to the date, and
 * topic and reading time in small caps. Use inside <ContentsYear>.
 */
export function ContentsEntry({ title, href, date, topic, readingTime }: ContentsEntryProps) {
  return (
    <li>
      <a href={href} className="group block py-3 text-ink no-underline">
        <span className="flex items-baseline gap-3">
          <span className="min-w-0 font-heading text-lg transition group-hover:text-primary">{title}</span>
          <span aria-hidden className="min-w-6 flex-1 border-b-2 border-dotted border-line" />
          <span className="shrink-0 font-body text-sm text-muted">
            <DateTime date={date} format="day" />
          </span>
        </span>
        <SmallCaps>
          {topic} · {readingTimeLabel(readingTime)}
        </SmallCaps>
      </a>
    </li>
  );
}
