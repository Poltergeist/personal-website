const KEY = "theme";
const ORDER = ["system", "light", "dark"] as const;
type ThemeChoice = (typeof ORDER)[number];
const LABEL: Record<ThemeChoice, string> = { system: "Auto", light: "Light", dark: "Dark" };

const current = (): ThemeChoice => {
  const theme = document.documentElement.dataset.theme;
  return theme === "light" || theme === "dark" ? theme : "system";
};

function show(choice: ThemeChoice) {
  for (const button of document.querySelectorAll("[data-theme-toggle]")) {
    button.textContent = LABEL[choice];
    button.setAttribute("aria-label", `Theme: ${LABEL[choice]}`);
  }
}

/** Makes every <ThemeToggle> on the page work. "system" follows the operating system. */
export function setupThemeToggle() {
  show(current());
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || !event.target.closest("[data-theme-toggle]")) return;
    const choice = ORDER[(ORDER.indexOf(current()) + 1) % ORDER.length];
    if (choice === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = choice;
    show(choice);
    try {
      if (choice === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, choice);
    } catch {
      // Storage blocked: the choice lasts until the next page.
    }
  });
}
