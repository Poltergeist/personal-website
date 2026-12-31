# personal-website

pnpm monorepo for my personal site and blog.

| Package | What it is | Command |
|---|---|---|
| `apps/web` (`@site/web`) | Astro site: static pages, React islands | `pnpm dev` |
| `packages/wizard` (`@site/wizard`) | Design-token wizard (Vite + React) | `pnpm wizard` |
| `packages/tokens` (`@site/tokens`) | `tokens.css` + `tokens.json`, written by the wizard | none |
| `packages/ui` (`@site/ui`) | React component library, Ladle workbench | `pnpm ladle` |
| `packages/links` (`@site/links`) | The short links for go.sp3c1.com | none |
| `apps/shortlinks` (`@site/shortlinks`) | AWS CDK stack that serves go.sp3c1.com | see below |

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
The site lives at https://www.sp3c1.com/ (Settings → Pages → Custom domain; DNS: `www` is a CNAME to
`poltergeist.github.io`). The workflow reads the address from the Pages settings, so internal links must go through
`url()` from `apps/web/src/lib/url.ts` (and links inside articles should be relative, like `../other-post/`). That way
the site keeps working if it ever moves under a path again.

## Short links

`https://go.sp3c1.com/<slug>` redirects (301) to an address. The bare host and unknown slugs go to the site (302).
A CloudFront Function answers every request; the list is baked into its code, so there is no database.

- Add a link in `packages/links/src/links.ts`: `"slug": "https://…"`. Slugs use `a-z`, `0-9` and single hyphens;
  addresses must be `https://`. `pnpm check` fails on anything else. The repository is public, so the list is too.
- Pushing a change to `main` deploys it (`.github/workflows/shortlinks.yml`). Browsers cache a link for an hour,
  so a changed target can take that long to show.
- Preview locally: `pnpm --filter @site/shortlinks diff` (needs AWS credentials).
- The function holds about 10 KB of links (a few hundred); the check says when the list is too long.
- Cost: CloudFront's free tier covers personal traffic; expect $0 a month.

### First setup (once)

Two stacks: `ShortlinksCertificate` in us-east-1 (CloudFront only takes certificates from there) and `Shortlinks`
in eu-central-1 (function and distribution). The certificate reaches the second stack through a CDK cross-region
reference: a small Lambda and SSM parameters, within the free tier. DNS for sp3c1.com is not in Route 53, so two
records are added by hand.

1. With AWS credentials for the target account, bootstrap both regions:
   `cd apps/shortlinks && pnpm exec cdk bootstrap aws://<account>/us-east-1 aws://<account>/eu-central-1`.
2. `pnpm --filter @site/shortlinks run deploy` (deploys both stacks). It waits on the certificate: open ACM
   (us-east-1), copy the validation CNAME for go.sp3c1.com and add it at the DNS provider. The deploy continues
   once ACM has seen it.
3. Add a CNAME `go` → the `CnameTarget` the deploy prints (`dxxxx.cloudfront.net`).
4. For deploys from GitHub: create an IAM OIDC provider for `token.actions.githubusercontent.com` and a role that
   trusts `repo:Poltergeist/personal-website:ref:refs/heads/main` and may assume the `cdk-*` bootstrap roles in
   both regions. Put its ARN in the repository variable `AWS_SHORTLINKS_ROLE_ARN`. Without it the workflow is skipped.

Leave both DNS records in place: ACM uses the validation record to renew the certificate.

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

- `pnpm build`: type-check and build the site and the Ladle static build, and synthesize the short-link stack
- `pnpm check`: type-check every package
- `pnpm tokens`: rewrite `tokens.css` from the saved choices, after changing the generator in `packages/wizard/src/tokens.ts`
- `pnpm cards`: fetch the German card data for the Yu-Gi-Oh! decks
- `pnpm fonts`: download, subset and self-host the fonts chosen in the wizard
- `pnpm --filter @site/shortlinks diff` / `run deploy`: preview or deploy go.sp3c1.com (needs AWS credentials)
