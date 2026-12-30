export interface DateTimeProps {
  date: Date;
  /** full: "30 December 2026" (datelines). day: "30 Dec" (lists grouped by year). */
  format?: "full" | "day";
}

const FORMATS = {
  full: { day: "numeric", month: "long", year: "numeric" },
  day: { day: "numeric", month: "short" },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

/**
 * A date as <time>, in British English order. Dates are read in UTC so a date
 * written in frontmatter ("2026-12-30") never shifts by a day.
 * Takes the surrounding font and colour; figures are old-style.
 */
export function DateTime({ date, format = "full" }: DateTimeProps) {
  const text = new Intl.DateTimeFormat("en-GB", { ...FORMATS[format], timeZone: "UTC" }).format(date);
  return (
    <time dateTime={date.toISOString().slice(0, 10)} className="oldstyle-nums">
      {text}
    </time>
  );
}
