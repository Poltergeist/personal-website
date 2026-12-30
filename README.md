# personal-website

pnpm monorepo for my personal site and blog.

| Package | What it is | Command |
|---|---|---|
| `apps/web` (`@site/web`) | Astro site: static pages, React islands | `pnpm dev` |
| `packages/wizard` (`@site/wizard`) | Design-token wizard (Vite + React) | `pnpm wizard` |
| `packages/tokens` (`@site/tokens`) | `tokens.css` + `tokens.json`, written by the wizard | none |
| `packages/ui` (`@site/ui`) | React component library, Ladle workbench | `pnpm ladle` |

## Writing

- Articles are MDX files in `apps/web/src/content/articles/`. The file name is the URL: `my-post.mdx` → `/articles/my-post/`.
- Frontmatter: `title`, `dek` (one-sentence subtitle), `topic`, `date` (`2026-12-30`), and `draft: true` while writing.
- Drafts show up in `pnpm dev` and are left out of the build, the RSS feed and the sitemap.
- Components from `@site/ui` can be imported in MDX: `import { Callout } from "@site/ui";`

### About and other pages

Standalone pages are MDX files in `apps/web/src/content/pages/`: `about.mdx` → `/about/`. Frontmatter: `title`, `description`
and `draft`. Published pages appear in the site menu; drafts and their menu links only show in `pnpm dev`.

### Yu-Gi-Oh! decks

German decklists, unlisted: `apps/web/src/content/yugioh/blue-eyes.mdx` → `/yugioh/blue-eyes/`. Nothing links to them, they
are missing from the sitemap and carry `noindex`. Unlisted is not private: this repository is public, so the files can be
found here. Do not add `/yugioh/` to a `robots.txt`: it would advertise the address and hide the `noindex` from crawlers.

1. Create the file with `title`, `dek`, `date` and `draft: true`, and paste the deck builder's YDK export, indented, under `ydk: |`.
   Notes about the deck go below the frontmatter (optional). The page shows them after the list; each `##` heading gets
   a jump link at the top, next to links to the list's sections.
2. Run `pnpm cards`. It writes the official German names and texts to `apps/web/src/data/cards.json` and the card
   images (English only) to `apps/web/src/assets/yugioh/`. Commit both. It stops
   with a list if a passcode is unknown or a card has no German version. Sources: YGOPRODeck and YGOResources.

### Preview images

The image shown when a link is shared is drawn during the build: one per article from its topic, title and dek, and
`og/site.png` for every other page. Colours come from the tokens. The fonts are separate static copies, so after changing
fonts in the wizard, change them in `apps/web/src/lib/preview-image.tsx` too.

### Article devices

| Device | How to write it |
|---|---|
| Drop cap | Automatic when the article starts with a paragraph |
| Section break | `---` on its own line |
| Table | A Markdown table |
| Code block | ` ```ts title="theme.ts" {2,4-5} `: file name and highlighted lines, both optional |
| Diff lines | End a line with `// [!code ++]` or `// [!code --]` |
| Sidenote | `<Sidenote n={1}>Text</Sidenote>` inside a paragraph, right after the word; number them yourself |
| Pull quote | `<PullQuote>A sentence from the article.</PullQuote>` |
| Figure | `<Figure caption="…">` with the image inside, blank lines around a Markdown image |
| Series | Frontmatter `series: { name: "…", part: 1 }` on every part |

`Sidenote`, `PullQuote`, `Figure` and `Callout` are imported from `@site/ui` at the top of the file.

How it is wired in `apps/web`: `astro.config.mjs` reads the file name, highlights and diff markers from code fences,
`src/mdx/components.tsx` maps Markdown elements to `@site/ui` components, and `src/content.config.ts` defines the frontmatter.

## Deploying

Pushing to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`); pull requests only run the checks.
The site lives at https://poltergeist.github.io/personal-website/ for now. The workflow reads the address from the
Pages settings, so internal links must go through `url()` from `apps/web/src/lib/url.ts` (and links inside articles
should be relative, like `../other-post/`).

To switch to sp3c1.com: add the DNS records for GitHub Pages, then enter the domain under Settings → Pages → Custom domain.
The next deploy builds for the root of the domain.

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
import { Callout } from "@site/ui";
import Demo from "../components/Demo.tsx"; // your own interactive React component
---
<Callout tone="warning">Static HTML, no JavaScript.</Callout>
<Demo client:visible />  <!-- interactive island -->
```

## Scripts

- `pnpm build`: type-check and build the site and the Ladle static build
- `pnpm check`: type-check every package
- `pnpm tokens`: rewrite `tokens.css` from the saved choices, after changing the generator in `packages/wizard/src/tokens.ts`
- `pnpm cards`: fetch the German card data for the Yu-Gi-Oh! decks
- `pnpm fonts`: download, subset and self-host the fonts chosen in the wizard
