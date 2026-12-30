# @site/ui

The site's React component library, styled only with `@site/tokens`. Work on it in Ladle:

```sh
pnpm ladle        # from the repo root
```

## Atomic design

Components are organised by [atomic design](https://atomicdesign.bradfrost.com/chapter-2/) level. The folder says the level:

| Level | Folder | What it is | Examples here |
|---|---|---|---|
| Atom | `src/atoms/` | One element with its own look. Cannot be split further usefully. | `Button`, `SmallCaps`, `DateTime`, `NavLink` |
| Molecule | `src/molecules/` | A few atoms plus content, doing one job together. | `Callout`, `CodeBlock`, `ContentsEntry`, `Figure` |
| Organism | `src/organisms/` | A distinct section of a page, built from molecules and atoms. | `ArticleHeader`, `ContentsList`, `SeriesNav`, `SiteHeader` |
| Template / page | `apps/web` | Astro layouts and pages. They **only compose** components and handle page layout. | `BaseLayout.astro`, `index.astro` |

Rules for the levels:

- A component may only import from its own level or lower (an atom never imports a molecule).
- Atoms and molecules never know where they are used: no page-specific names, no data fetching.
- Templates and pages live in `apps/web`, not here.

## Build the component first, then use it

1. **Build it in `@site/ui`** at the right level, with a `*.stories.tsx` file next to it.
2. **Check it in Ladle** in light and dark mode and at 375px width.
3. **Export it** from `src/index.ts`.
4. **Use it** in `apps/web`.

Pages do not contain one-off markup with its own look. The rule of thumb is: **anything that appears twice, or has its own look, becomes a component.** Page layout (a grid wrapper, spacing between sections) stays in the Astro page; that is the template's job.

## Rigid over flexible

A component has one look, chosen by the design, not by the caller. That keeps the number of possible states small and the design consistent.

- **Few props, closed sets:** `variant: "primary" | "secondary" | "ghost"`, not free strings or numbers.
- **No style overrides:** no `className` or `style` props. Behaviour attributes (`onClick`, `disabled`, `aria-*`, `href`, `target`) may pass through.
- **No positioning inside components:** components have no outer margin. The parent places them.
- **A new look is a design decision:** add a variant deliberately (and update `DESIGN.md` if needed), never a one-off override.

## Composition over configuration

Build variations by nesting components and passing `children`, not by adding configuration props.

```tsx
// Configuration (avoid): every new need adds a prop and a branch inside the component
<Card title="Choosing a type scale" showTag tagText="Design" showMeta metaPosition="bottom" icon="book" />

// Composition (prefer): small parts, arranged by the caller
<ContentsList>
  <ContentsYear year={2026}>
    <ContentsEntry href="/articles/type-scale/" title="Choosing a type scale" date={date} topic="Design" readingTime={6} />
  </ContentsYear>
</ContentsList>

<Callout tone="warning">
  <p>Large islands still cost JavaScript.</p>
  <Button href="/posts/islands" variant="secondary">Read about islands</Button>
</Callout>
```

Warning signs that a component needs splitting instead of another prop:

- boolean flags like `showX`, `hideY`, `compact`, `withBorder`
- props that only switch layout (`layout="horizontal"`, `align="right"`)
- render-config objects (`columns={[...]}`, `actions={{...}}`)
- more than about five props

When you see one, split the component into smaller parts and compose them.

## Styling

- Tailwind utilities built from the tokens only: `bg-paper`, `text-ink`, `text-muted`, `border-line`, `bg-primary`, `text-info`, `font-heading`, `text-lg`, `rounded-md`, and so on.
- No arbitrary values (`text-[17px]`, `bg-[#fff]`). If a value is missing, it belongs in the token wizard.
- Variants are full class strings in a map (see `Callout.tsx`), so Tailwind can find them.

## Using the library

```astro
---
import { Callout } from "@site/ui";
---
<Callout tone="warning"><p>Static HTML, no JavaScript.</p></Callout>
```

No component here needs a `client:*` directive. `ThemeToggle` and the copy button in `CodeBlock` are static markup plus a small
script, so pages do not load React for them. Call each script once per page:

```astro
<script>
  import { setupCopyButtons, setupPrintDetails, setupThemeToggle } from "@site/ui";
  setupThemeToggle(); // already in BaseLayout.astro
  setupPrintDetails(); // already in BaseLayout.astro: opens every <details> while printing
  setupCopyButtons(); // on pages that show code blocks
</script>
```

**Print.** A component that looks different on paper says so with `print:` utilities inside itself, never through a prop.
Interactive bits (navigation, toggles, copy buttons, open/close markers) get `print:hidden`. `DeckEntry` prints open, with
`CardDetails` showing only the facts and card text.

Use a React island (`client:visible`) for things with real state, such as an interactive demo in an article.

In articles you never write `<CodeBlock>` yourself: `apps/web/src/mdx/components.tsx` renders every Markdown code fence with it.

Internal links are passed in by the site, because it may live at a sub-path: `SiteHeader` takes `homeHref`, links take `href`.

The consuming stylesheet must scan this package for class names: `@source "<path>/packages/ui/src";`.

Components can be placed inside an article (`prose-article`): article styles only apply to elements without a class (plain Markdown output), so components keep their own look. When a component renders a link, heading, list, quote, image, inline `code` or `<mark>` itself, give it a class. Content passed in as `children` (for example a link inside a `Callout`) has no class and correctly gets the article styling.
