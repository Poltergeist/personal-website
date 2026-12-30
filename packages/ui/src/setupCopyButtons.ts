/** Makes every <CodeBlock> copy button on the page work. Removed diff lines are left out of the copy. */
export function setupCopyButtons() {
  document.addEventListener("click", async (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>("[data-copy]") : null;
    const block = button?.closest("[data-code-block]");
    if (!button || !block) return;

    const lines = [...block.querySelectorAll(".line:not(.remove)")].map((line) => (line.textContent ?? "").trimEnd());
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      button.textContent = "Copied";
    } catch {
      button.textContent = "Copy failed";
    }
    setTimeout(() => (button.textContent = "Copy"), 2000);
  });
}
