import { getCollection, type CollectionEntry } from "astro:content";
import type { ImageMetadata } from "astro";
import cardData from "../data/cards.json";

export type Deck = CollectionEntry<"yugioh">;

interface Card {
  name: string;
  group: string;
  label: string;
  facts: string;
  text: string;
}
export interface DeckLine extends Card {
  count: number;
  image: ImageMetadata;
}

const cards: Record<string, Card> = cardData;

const images = import.meta.glob<ImageMetadata>("../assets/yugioh/*.jpg", { import: "default", eager: true });

/** Yu-Gi-Oh! decks. Unlisted: never link to them, and keep them out of the sitemap. Drafts only show in development. */
export const getDecks = () => getCollection("yugioh", ({ data }) => import.meta.env.DEV || !data.draft);

/** Reads a YDK deck (one passcode per line, a line per copy) into its three parts. */
export function readDeck(deck: Deck): Record<"main" | "extra" | "side", DeckLine[]> {
  const parts = { main: new Map<number, DeckLine>(), extra: new Map<number, DeckLine>(), side: new Map<number, DeckLine>() };
  let part: keyof typeof parts = "main";
  for (const line of deck.data.ydk.split("\n").map((l) => l.trim())) {
    if (line === "#main") part = "main";
    else if (line === "#extra") part = "extra";
    else if (line === "!side") part = "side";
    else if (/^\d+$/.test(line)) {
      const id = Number(line);
      const card = cards[id];
      const image = images[`../assets/yugioh/${id}.jpg`];
      if (!card || !image) throw new Error(`Deck "${deck.id}": no data for card ${id}. Run pnpm cards.`);
      const known = parts[part].get(id);
      if (known) known.count++;
      else parts[part].set(id, { ...card, image, count: 1 });
    } else if (line && !line.startsWith("#")) throw new Error(`Deck "${deck.id}": cannot read the line "${line}"`);
  }
  return { main: [...parts.main.values()], extra: [...parts.extra.values()], side: [...parts.side.values()] };
}

export const countCards = (lines: DeckLine[]) => lines.reduce((sum, line) => sum + line.count, 0);
