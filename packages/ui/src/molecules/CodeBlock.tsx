import type { ReactNode } from "react";

export interface CodeBlockProps {
  /** File name, or the language when there is no file. */
  label?: string;
  /** Shiki's <code> element with one .line span per line. */
  children: ReactNode;
}

/**
 * Highlighted code with a label, line numbers and a copy button.
 * The markup is static: call setupCopyButtons() once per page to make the button work.
 */
export function CodeBlock({ label, children }: CodeBlockProps) {
  return (
    <figure data-code-block className="group">
      <figcaption className="mb-2 flex items-baseline justify-between gap-4 font-ui text-sm text-muted">
        <span>{label}</span>
        <button
          type="button"
          data-copy
          className="cursor-pointer transition hover:text-ink focus-visible:opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:focus-visible:opacity-100 print:hidden"
        >
          Copy
        </button>
      </figcaption>
      <pre tabIndex={0} className="code-lines overflow-x-auto rounded-md border-2 border-line bg-surface py-4 text-sm print:break-inside-avoid print:overflow-visible print:whitespace-pre-wrap">
        {children}
      </pre>
    </figure>
  );
}
