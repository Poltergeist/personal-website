// Public API of @site/ui, grouped by atomic level. See ../README.md for the rules.

// Atoms: single elements
export { Button, type ButtonProps } from "./atoms/Button.tsx";
export { DateTime, type DateTimeProps } from "./atoms/DateTime.tsx";
export { NavLink, type NavLinkProps } from "./atoms/NavLink.tsx";
export { PullQuote, type PullQuoteProps } from "./atoms/PullQuote.tsx";
export { Sidenote, type SidenoteProps } from "./atoms/Sidenote.tsx";
export { SmallCaps, type SmallCapsProps } from "./atoms/SmallCaps.tsx";
export { Tag, type TagProps } from "./atoms/Tag.tsx";
export { ThemeToggle } from "./atoms/ThemeToggle.tsx";

// Molecules: atoms combined with content
export { Callout, type CalloutProps, type CalloutTone } from "./molecules/Callout.tsx";
export { CardDetails, type CardDetailsProps } from "./molecules/CardDetails.tsx";
export { CodeBlock, type CodeBlockProps } from "./molecules/CodeBlock.tsx";
export { ContentsEntry, type ContentsEntryProps } from "./molecules/ContentsEntry.tsx";
export { DeckEntry, type DeckEntryProps } from "./molecules/DeckEntry.tsx";
export { Figure, type FigureProps } from "./molecules/Figure.tsx";

// Organisms: page sections
export { ArticleHeader, type ArticleHeaderProps } from "./organisms/ArticleHeader.tsx";
export { ContentsList, ContentsYear, type ContentsListProps, type ContentsYearProps } from "./organisms/ContentsList.tsx";
export { DeckHeader, type DeckHeaderProps } from "./organisms/DeckHeader.tsx";
export { DeckSection, type DeckSectionProps } from "./organisms/DeckSection.tsx";
export { PageNav, PageNavGroup, PageNavLink, type PageNavGroupProps, type PageNavLinkProps, type PageNavProps } from "./organisms/PageNav.tsx";
export { SeriesNav, SeriesPart, type SeriesNavProps, type SeriesPartProps } from "./organisms/SeriesNav.tsx";
export { SiteFooter, type SiteFooterProps } from "./organisms/SiteFooter.tsx";
export { SiteHeader, type SiteHeaderProps } from "./organisms/SiteHeader.tsx";

// Browser behaviour for static components
export { setupCopyButtons } from "./setupCopyButtons.ts";
export { setupPrintDetails } from "./setupPrintDetails.ts";
export { setupThemeToggle } from "./setupThemeToggle.ts";
