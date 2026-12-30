import { DateTime } from "../atoms/DateTime.tsx";
import { SmallCaps } from "../atoms/SmallCaps.tsx";
import { readingTimeLabel } from "../format.ts";

export interface ArticleHeaderProps {
  /** Kicker above the title. */
  topic: string;
  title: string;
  /** One-sentence italic subtitle. */
  dek: string;
  date: Date;
  /** Minutes. */
  readingTime: number;
}

/** Top of an article: kicker, title, dek, and a dateline closed by a hairline rule. */
export function ArticleHeader({ topic, title, dek, date, readingTime }: ArticleHeaderProps) {
  return (
    <header>
      <p>
        <SmallCaps tone="accent">{topic}</SmallCaps>
      </p>
      <h1 className="mt-3 text-4xl">{title}</h1>
      <p className="mt-5 text-lg italic text-muted">{dek}</p>
      <p className="mt-6 border-b border-line pb-3">
        <SmallCaps>
          <DateTime date={date} /> · {readingTimeLabel(readingTime)}
        </SmallCaps>
      </p>
    </header>
  );
}
