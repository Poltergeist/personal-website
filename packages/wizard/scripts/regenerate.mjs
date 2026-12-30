// Rewrites packages/tokens/tokens.css from the choices saved in tokens.json, without opening the wizard.
// Run with `pnpm tokens` after changing the CSS generator in src/tokens.ts.
import { readFile, writeFile } from "node:fs/promises";
import { generateCss, normalize } from "../src/tokens.ts";

const tokens = new URL("../../tokens/", import.meta.url);
const { decisions } = JSON.parse(await readFile(new URL("tokens.json", tokens), "utf8"));
if (!decisions) throw new Error("tokens.json has no saved decisions");
await writeFile(new URL("tokens.css", tokens), generateCss(normalize(decisions)));
console.log("Wrote packages/tokens/tokens.css");
