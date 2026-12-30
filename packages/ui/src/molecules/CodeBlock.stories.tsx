import { useEffect } from "react";
import type { Story, StoryDefault } from "@ladle/react";
import { setupCopyButtons } from "../setupCopyButtons.ts";
import { CodeBlock } from "./CodeBlock.tsx";

export default { title: "Molecules / CodeBlock" } satisfies StoryDefault;

let ready = false;

export const Lines: Story = () => {
  useEffect(() => {
    if (!ready) setupCopyButtons();
    ready = true;
  }, []);
  return (
    <div className="max-w-measure">
      <CodeBlock label="theme.ts">
        <code>
          <span className="line">const key = "theme";</span>
          {"\n"}
          <span className="line highlighted">const saved = localStorage.getItem(key);</span>
          {"\n"}
          <span className="line diff remove">if (saved) apply(saved);</span>
          {"\n"}
          <span className="line diff add">if (isTheme(saved)) apply(saved);</span>
        </code>
      </CodeBlock>
    </div>
  );
};
