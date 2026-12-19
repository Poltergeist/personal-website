import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tokenWizard from "./save-plugin.ts";

export default defineConfig({
  plugins: [react(), tailwindcss(), tokenWizard()],
});
