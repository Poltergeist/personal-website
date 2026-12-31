# DESIGN.md — sp3c1 Personal Blog

## Purpose & audience

A Personal website for a professional Software engineer.
They are using the name Sp3c1, they use this blog for publishing articles which they write about their projects and thinking.
Topics vary but in general they are technical.

- **Identity:** "Sp3c1" is the site name and handle. The About page also shows the real name and a portrait photo.
- **Language:** English only, except the unlisted Yu-Gi-Oh! decklists, which are in German (German dates and „quotes“). English typography: “curly quotes”, en dashes for ranges (2024–2026), dates as "19 December 2026".

## Personality

Like a well-written book which has been read a lot of times, full of annotations.
Smart, warm, more on the serious side, personal and like a printed book.
NOT: a SaaS landing page, not a news outlet

## References (and what to take from each)

- Bookshelf: the colorful backs of the books in various sizes. Mood only (warmth, variety, a collection that grows); not a literal visual element.
- Newspaper: Using typography for styling

## Typography

Hierarchy comes from type (size, style, case, rules), not from boxes, colour or icons. This is the newspaper lesson.

| Role | Face | Why |
|---|---|---|
| Headings | DM Serif Display 400 | High-contrast display serif, headline presence |
| Body | Literata (variable, optical sizes) | Book face built for long reading; real italics, small caps, old-style figures |
| UI / meta | Instrument Sans | Navigation, datelines, captions, labels: the "small print" |
| Code | Fira Code | Readable, with code ligatures |

- **Scale:** base 20px, ratio 1.333 (desktop), fluid down to 1.125 on small screens. Use the scale steps `text-xs` … `text-5xl` only.
- **Rhythm:** body line-height 1.5, headings 1.05, 1.5em between paragraphs.
- **Measure:** 66ch, the classic book measure; it also leaves room for sidenotes.
- **Typographic devices** (newspaper / book):
  - Real small caps for abbreviations and kickers.
  - Old-style figures in running text, tabular figures in tables.
  - Italics for emphasis and titles of works, never faux-bold for emphasis.
  - Hairline rules to separate sections instead of cards or backgrounds.
- **Article devices** (chosen by comparing them side by side):
  - **Kicker:** the topic in small caps above the title, in the accent colour.
  - **Dek:** a one-sentence italic subtitle below the title, muted.
  - **Dateline:** date and reading time in small caps, then a hairline rule.
  - **Drop cap:** sunk three lines (CSS `initial-letter: 3`) in the heading face; the rest of the first line in small caps.
  - **Pull quotes:** in the text column, large heading-face italic between a strong rule above and a hairline below. At most one or two per article.
  - **Section break:** spaced stars `*  *  *` (Literata), centred, between major sections.

## Color

Colour is used sparingly, like ink on paper. Most of the page is neutral.

- **Paper and ink:** neutrals with a faint warm-rose tint (hue 10, chroma 0.01).
  - Light: paper `#fbfafa`, surface `#f6f3f3`, ink `#1a1616`, muted `#585051`, rules `#e9e4e4`.
  - Dark: follows the system; readers can switch with the theme toggle.
- **Accent:** raspberry `#b24a70` (oklch 55.5% 0.14 360). Used for links, focus rings and text selection, and nothing decorative.
- **Status colours** (callouts and states): info blue (hue 245), success green (150), warning amber (75), danger red (25). Part of the palette, defined in the token wizard ("Supporting" step).
- **Code highlighting:** currently "colorful", built from the status hues.
- **Contrast:** every text/background pair meets WCAG AA (4.5:1) in light and dark mode. The token wizard checks this.
- **The palette** is exactly what `@site/tokens` defines: neutrals, accent, the four status colours, highlight and code colours. Nothing else.

## Layout & spacing

- **Mobile first:** everything must work at 375px before it gets wider.
- **Article page:** one reading column at the measure; header and footer are quiet.
- **Spacing:** Tailwind's 4px scale only, no arbitrary values.
- **Print:** paper always gets the light colours and a smaller base (about 11pt). The site navigation, footer and controls stay off the page; whatever opens on click prints open, and sidenotes print below their line. A printed decklist lists every card with its facts and full text, each card kept on one page.
- **Annotations are sidenotes:** on wide screens they sit in the right margin next to the line they refer to; on small screens they become numbered notes that expand inline when tapped. The margin version starts at 1280px (`xl`).
- **Home page = table of contents** (like a book's contents page):
  - one short intro line about Sp3c1
  - a "Contents" list grouped by year
  - each entry: title in the heading face, a dotted leader to the date (old-style figures), and topic and reading time in small caps
  - no hero and no card grid

## Components

Existing in `@site/ui`: Button, DateTime, NavLink, PullQuote, Sidenote, SmallCaps, Tag, ThemeToggle (atoms); Callout, CodeBlock, ContentsEntry, CardDetails, DeckEntry, Figure (molecules); ArticleHeader, ContentsList, DeckHeader, DeckSection, PageNav, SeriesNav, SiteHeader, SiteFooter (organisms). Drop cap, section breaks and tables are article styles in the tokens, because Markdown produces them.

How components are built (atomic design, component first, rigid over flexible, composition over configuration): see `packages/ui/README.md`.

- **Shape:** 4px corners, 2px borders, soft shadows (as set in the tokens).
- **Article components** (all built):
  - article header (kicker, title, dek, dateline; see Typography → Article devices)
  - sidenote
  - figure with caption
  - table (plain Markdown, styled by the tokens)
  - pull quote
  - series navigation ("part 2 of 4")
  - article list (typographic, see Layout)
- **Code blocks:**
  - filename or language label above the block (UI face, small, muted)
  - copy button, shown on hover and keyboard focus, always visible on touch screens (a small shared script, not an island: code blocks come from Markdown, which cannot carry one)
  - line numbers in the gutter (muted, not selectable)
  - highlighted lines, plus added/removed lines for diffs, using the palette's soft tints: blue for highlighted, green for added, red for removed
  - colours come from the `--astro-code-*` tokens
- **Decklists** follow the same line: copies, a small card picture, German card name, dotted leader to the kind; a line opens to show the card larger beside its text. Card pictures need no caption (the name is next to them). When a deck has notes, the list comes first and the notes follow; below the header, a page nav (small-caps group titles, wrapping accent links) jumps to the list's sections and the notes' headings.
- **Article lists are typographic** (title, date, topic, as on the contents page), never a row of cards.

## Imagery

Images are optional: many articles have none, and every layout must look complete with text and code only.

When an article has images, they are one of:

- **Diagrams:** architecture sketches, flowcharts, charts. Drawn in the palette (ink, muted, accent), on paper, no drop shadows.
- **Screenshots:** terminal output and UIs, cropped to what matters; framed with a 1px rule; prefer real text (code blocks) over screenshots of text.
- **Own photos:** projects, hardware, places. Real, not stock; never purely decorative.

Every image is a `<figure>` with a caption in the UI face (small, muted). Images keep the 4px corners from the tokens. Alt text is mandatory.

## Motion

Quiet, like paper: 230ms with gentle easing. Links change colour or underline thickness; cards and buttons may lift slightly on hover. No scroll-triggered animations, no entrance animations. Respects `prefers-reduced-motion`.

## Copy voice

**A personal essay structured as *They Say / I Say*** (Graff & Birkenstein).

- **Structure:** start from what others say or commonly assume ("Most advice about unfamiliar code says…"), then give your own position and argue for it ("I think the better question is…"). Name the counter-argument and answer it.
- **Tone:** first person, plain and precise, warm, more serious than playful; dry humour is fine. Explain the *why*, admit mistakes and reversals ("What I got wrong").
- **Site copy** (navigation, labels, empty states) is short and literal: "Articles", "All articles", "Continue reading". No marketing language (see Banned).

## Banned

- Gradients, glassmorphism, blurred blobs
- Emoji or generic icon-library icons in unnecessary places
- Centered hero + three feature cards
- Purple/violet hues (roughly 270–320°), teal, or any color not in the palette. The raspberry accent (hue 360) is allowed.
- Marketing copy ("unlock", "seamless", "elevate")
- Arbitrary Tailwind values; use tokens only

## Review checklist (critique agent)

1. Would this pass as a personal website? If it looks like a SaaS app or generic ai slop, fail.
2. Only palette colors and scale sizes used?
3. Any banned pattern present?
4. Readable at arm's length on a 375px screen?
5. Does each screen have one clear focal point?
6. Is dark mode just as good as light mode? Check every screen in both.
7. Does type do the work? Hierarchy should come from size, small caps, italics and rules, not boxes, colours or icons.
8. Does the copy follow the voice? Personal essay, They Say / I Say structure, no marketing language.
9. Is anything on the page built ad hoc instead of from a `@site/ui` component?
10. Does a component take props that only change its look (configuration instead of composition)?
