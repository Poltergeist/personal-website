import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../cx.ts";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

interface Common {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

// Behaviour attributes (onClick, disabled, aria-*, target…) pass through; appearance overrides do not.
type NoStyling = "className" | "style" | "children";

export type ButtonProps = Common &
  (
    | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, NoStyling>)
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, NoStyling>)
  );

const VARIANTS: Record<Variant, string> = {
  primary: "bg-primary text-primary-fg hover:shadow-md",
  secondary: "border border-line bg-surface text-ink hover:shadow-sm",
  ghost: "text-ink hover:bg-surface",
};

const SIZES: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
};

/** Button, or a link styled as one when `href` is given. */
export function Button({ variant = "primary", size = "md", children, ...rest }: ButtonProps) {
  const classes = cx(
    "inline-flex items-center justify-center gap-2 rounded-md font-ui font-semibold no-underline",
    "transition hover:-translate-y-px active:translate-y-0 disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
  );
  if ("href" in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
