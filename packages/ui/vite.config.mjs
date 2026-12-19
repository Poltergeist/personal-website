// Vite config for Ladle. Ladle brings its own Vite and React plugin, so only Tailwind is added.
import tailwindcss from "@tailwindcss/vite";

export default {
  plugins: [tailwindcss()],
};
