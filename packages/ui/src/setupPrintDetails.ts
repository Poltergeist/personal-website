/**
 * Opens every closed <details> (such as a <DeckEntry>) while the page prints, so the paper
 * shows what the screen hides behind a click. Closes them again afterwards.
 */
export function setupPrintDetails() {
  let opened: HTMLDetailsElement[] = [];
  window.addEventListener("beforeprint", () => {
    opened = [...document.querySelectorAll<HTMLDetailsElement>("details:not([open])")];
    for (const details of opened) details.open = true;
  });
  window.addEventListener("afterprint", () => {
    for (const details of opened) details.open = false;
    opened = [];
  });
}
