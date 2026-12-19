import type { Story, StoryDefault } from "@ladle/react";
import { Button, type ButtonProps } from "./Button.tsx";

export default { title: "Components / Button" } satisfies StoryDefault;

export const Variants: Story = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button>Subscribe via RSS</Button>
    <Button variant="secondary">All articles</Button>
    <Button variant="ghost">Cancel</Button>
    <Button disabled>Disabled</Button>
  </div>
);

export const Sizes: Story = () => (
  <div className="flex items-center gap-3">
    <Button size="sm">Small</Button>
    <Button>Medium</Button>
  </div>
);

export const AsLink: Story = () => <Button href="#">I am a link</Button>;

export const Playground: Story<Pick<ButtonProps, "variant" | "size"> & { label: string }> = ({ label, ...props }) => (
  <Button {...props}>{label}</Button>
);
Playground.args = { label: "Button" };
Playground.argTypes = {
  variant: { options: ["primary", "secondary", "ghost"], control: { type: "radio" }, defaultValue: "primary" },
  size: { options: ["sm", "md"], control: { type: "radio" }, defaultValue: "md" },
};
