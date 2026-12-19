/** @type {import("@ladle/react").UserConfig} */
export default {
  stories: "src/**/*.stories.tsx",
  viteConfig: "vite.config.mjs",
  addons: {
    theme: { enabled: true, defaultState: "light" },
    width: { enabled: true },
    a11y: { enabled: true },
  },
};
