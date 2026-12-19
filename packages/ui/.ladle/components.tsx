import type { GlobalProvider } from "@ladle/react";
import { useEffect } from "react";
import "@site/tokens/fonts.css";
import "./ladle.css";

// Mirror Ladle's theme switch onto the same attribute the site uses.
export const Provider: GlobalProvider = ({ children, globalState }) => {
  useEffect(() => {
    const root = document.documentElement;
    if (globalState.theme === "dark" || globalState.theme === "light") root.dataset.theme = globalState.theme;
    else delete root.dataset.theme;
  }, [globalState.theme]);
  return <div className="min-h-dvh bg-paper p-6 font-body text-ink">{children}</div>;
};
