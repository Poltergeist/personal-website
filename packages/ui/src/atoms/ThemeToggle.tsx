/**
 * Cycles Auto → Light → Dark and remembers the choice.
 * The markup is static: call setupThemeToggle() once per page to make it work.
 * Pair with the inline script in the site's layout to avoid a flash on load.
 */
export function ThemeToggle() {
  return (
    <button
      type="button"
      data-theme-toggle
      aria-label="Theme: Auto"
      className="inline-flex cursor-pointer items-center rounded-md border border-line px-2.5 py-1 font-ui text-xs text-muted transition hover:text-ink"
    >
      Auto
    </button>
  );
}
