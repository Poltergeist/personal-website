# personal-website

pnpm monorepo for my personal site and blog.

| Package | What it is | Command |
|---|---|---|
| `apps/web` (`@site/web`) | Astro site: static pages, React islands | `pnpm dev` |
| `packages/wizard` (`@site/wizard`) | Design-token wizard (Vite + React) | `pnpm wizard` |
| `packages/tokens` (`@site/tokens`) | `tokens.css` + `tokens.json`, written by the wizard | none |
| `packages/ui` (`@site/ui`) | React component library, Ladle workbench | `pnpm ladle` |

## Changing the design

1. `pnpm wizard` opens the wizard with the current saved tokens.
2. Adjust, then click **Save to project**. This writes `packages/tokens/tokens.css` and `tokens.json`.
3. The site (`pnpm dev`) and Ladle (`pnpm ladle`) pick the change up live.
4. If you changed fonts, run `pnpm fonts` to self-host them (needs `python3`; a virtualenv is created on first run).

Never edit `packages/tokens/*` by hand: the wizard would overwrite it on the next save.

## Building UI

Design rules live in `DESIGN.md`; component rules in `packages/ui/README.md`
(atomic design, component first, rigid over flexible, composition over configuration).

## Extending the wizard

- Token model and CSS output: `packages/wizard/src/tokens.ts`
- Controls: `packages/wizard/src/Wizard.tsx`; live preview: `Preview.tsx`
- Fonts: add to `packages/wizard/src/fonts.ts`, then regenerate the feature data with
  `packages/wizard/scripts/gen-font-features.py` (needs `fonttools`, see the script header).

## Using tokens and components

```css
/* any Tailwind v4 stylesheet */
@import "tailwindcss";
@import "@site/tokens/tokens.css";
@source "<path to>/packages/ui/src"; /* so component classes are generated */
```

```astro
---
import { Callout, ThemeToggle } from "@site/ui";
---
<Callout tone="warning">Static HTML, no JavaScript.</Callout>
<ThemeToggle client:load />  <!-- interactive island -->
```

## Scripts

- `pnpm build`: type-check and build the site and the Ladle static build
- `pnpm check`: type-check every package
- `pnpm fonts`: download, subset and self-host the fonts chosen in the wizard
