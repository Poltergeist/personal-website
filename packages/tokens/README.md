# @site/tokens

The single source of truth for the site's design tokens.

- `tokens.css`: Tailwind v4 `@theme` with fonts, type scale, palettes, semantic colours, radii, shadows and motion, plus base and `prose-article` styles.
- `tokens.json`: the decisions behind it. The wizard loads this file when it starts.

**Do not edit these files by hand.** Run `pnpm wizard` from the repo root, change what you need, then click **Save to project**.

Usage in a Tailwind v4 stylesheet:

```css
@import "tailwindcss";
@import "@site/tokens/tokens.css";
```
