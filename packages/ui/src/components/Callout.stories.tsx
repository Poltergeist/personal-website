import type { Story, StoryDefault } from "@ladle/react";
import { Callout, type CalloutTone } from "./Callout.tsx";

export default { title: "Components / Callout" } satisfies StoryDefault;

export const AllTones: Story = () => (
  <div className="max-w-measure space-y-4">
    <Callout tone="info">Fonts are self-hosted, so there are no third-party requests on page load.</Callout>
    <Callout tone="success">
      Use <code>client:visible</code> for islands below the fold.
    </Callout>
    <Callout tone="warning">Large islands still cost JavaScript. Measure before you ship.</Callout>
    <Callout tone="danger" title="Removed in v8">
      This API no longer exists.
    </Callout>
  </div>
);

export const Playground: Story<{ tone: CalloutTone; text: string }> = ({ tone, text }) => (
  <div className="max-w-measure">
    <Callout tone={tone}>{text}</Callout>
  </div>
);
Playground.args = { text: "A short note for the reader." };
Playground.argTypes = {
  tone: { options: ["info", "success", "warning", "danger"], control: { type: "radio" }, defaultValue: "info" },
};
