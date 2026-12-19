import { useEffect, useState } from "react";
import { cx } from "../cx.ts";

export type ThemeChoice = "system" | "light" | "dark";
const KEY = "theme";
const ORDER: ThemeChoice[] = ["system", "light", "dark"];
const LABEL: Record<ThemeChoice, string> = { system: "Auto", light: "Light", dark: "Dark" };
const ICON: Record<ThemeChoice, string> = { system: "◐", light: "☀︎", dark: "☾" };

function apply(choice: ThemeChoice) {
  const root = document.documentElement;
  if (choice === "system") delete root.dataset.theme;
  else root.dataset.theme = choice;
}

/**
 * Cycles Auto → Light → Dark and remembers the choice.
 * Interactive island: render with `client:load` in Astro.
 * Pair with the inline script in the site's layout to avoid a flash on load.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const [choice, setChoice] = useState<ThemeChoice>("system");

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") setChoice(saved);
  }, []);

  const next = () => {
    const value = ORDER[(ORDER.indexOf(choice) + 1) % ORDER.length];
    setChoice(value);
    apply(value);
    if (value === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
  };

  return (
    <button
      type="button"
      onClick={next}
      title={`Theme: ${LABEL[choice]} (click to change)`}
      className={cx(
        "inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1 font-ui text-xs text-muted",
        "transition hover:text-ink",
        className,
      )}
    >
      <span aria-hidden>{ICON[choice]}</span>
      {LABEL[choice]}
    </button>
  );
}
