import type { Story, StoryDefault } from "@ladle/react";
import { PageNav, PageNavGroup, PageNavLink } from "./PageNav.tsx";

export default { title: "Organisms / PageNav" } satisfies StoryDefault;

export const DeckPage: Story = () => (
  <div className="max-w-measure">
    <PageNav label="Auf dieser Seite">
      <PageNavGroup title="Deckliste">
        <PageNavLink href="#monster">Monster</PageNavLink>
        <PageNavLink href="#zauber">Zauber</PageNavLink>
        <PageNavLink href="#fallen">Fallen</PageNavLink>
        <PageNavLink href="#extra-deck">Extra Deck</PageNavLink>
      </PageNavGroup>
      <PageNavGroup title="Anleitung">
        <PageNavLink href="#combo-1">Combo 1: Maid des Weißen</PageNavLink>
        <PageNavLink href="#combo-2">Combo 2: Weiser mit den blauen Augen</PageNavLink>
        <PageNavLink href="#combo-3">Combo 3: Wunsch nach blauen Augen</PageNavLink>
        <PageNavLink href="#fehler">Häufige Fehler</PageNavLink>
      </PageNavGroup>
    </PageNav>
  </div>
);
