import type { ReactNode } from "react";

export interface SidenoteProps {
  /** Number of the note, unique within the article: 1, 2, 3… */
  n: number;
  /** Inline content only (text, links, emphasis): the note sits inside a paragraph. */
  children: ReactNode;
}

/**
 * A numbered note. On wide screens it sits in the right margin next to its line;
 * on small screens the number is a control that opens the note in place. No JavaScript.
 * In print every note shows in place.
 */
export function Sidenote({ n, children }: SidenoteProps) {
  const id = `sidenote-${n}`;
  return (
    <>
      <input type="checkbox" id={id} aria-label={`Show note ${n}`} className="peer sr-only xl:hidden" />
      <label
        htmlFor={id}
        className="cursor-pointer px-2 py-2 align-super font-ui text-xs text-primary peer-focus-visible:outline-2 xl:cursor-auto xl:px-1"
      >
        {n}
      </label>
      <span
        role="note"
        className="my-3 hidden border-l-2 border-line pl-4 font-ui text-sm text-muted peer-checked:block xl:float-right xl:clear-right xl:my-0 xl:-mr-60 xl:block xl:w-52 xl:border-0 xl:pl-0 print:block"
      >
        <span className="text-primary">{n}</span> {children}
      </span>
    </>
  );
}
