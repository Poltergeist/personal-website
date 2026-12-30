import { CodeBlock } from "@site/ui";
import type { ReactNode } from "react";

interface PreProps {
  children?: ReactNode;
  "data-title"?: string;
  "data-language"?: string;
}

/** Wires a Markdown code fence to <CodeBlock>: title="…" on the fence wins over the language. */
function Pre({ children, "data-title": title, "data-language": language }: PreProps) {
  return <CodeBlock label={title ?? (language === "plaintext" ? undefined : language)}>{children}</CodeBlock>;
}

/** Replacements for Markdown elements in articles. */
export const mdxComponents = { pre: Pre };
