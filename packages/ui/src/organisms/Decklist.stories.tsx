import type { Story, StoryDefault } from "@ladle/react";
import { CardDetails } from "../molecules/CardDetails.tsx";
import { DeckEntry } from "../molecules/DeckEntry.tsx";
import { DeckHeader } from "./DeckHeader.tsx";
import { DeckSection } from "./DeckSection.tsx";

export default { title: "Organisms / Decklist" } satisfies StoryDefault;

// A plain stand-in with the proportions of a card.
const CARD = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="268" height="391"><rect width="268" height="391" fill="gray"/></svg>')}`;

export const Default: Story = () => (
  <div className="max-w-measure">
    <DeckHeader title="Blauäugig" dek="Große Drachen, wenig Umwege." date={new Date("2026-12-30")}>
      Main Deck 40 · Extra Deck 15
    </DeckHeader>
    <div className="mt-10 flex flex-col gap-10">
      <DeckSection id="monster" title="Monster" count={4}>
        <DeckEntry count={3} name="Blauäugiger w. Drache" label="Normal" thumbnail={CARD}>
          <CardDetails name="Blauäugiger w. Drache" image={CARD} facts="Drache/Normal · LICHT · Stufe 8 · ATK 3000 · DEF 2500">
            Dieser legendäre Drache ist eine mächtige Zerstörungsmaschine.
          </CardDetails>
        </DeckEntry>
        <DeckEntry count={1} name="Ein sehr langer Kartenname, der auf kleinen Bildschirmen umbrechen muss" label="Effekt" thumbnail={CARD}>
          <CardDetails name="Ein sehr langer Kartenname, der auf kleinen Bildschirmen umbrechen muss" image={CARD} facts="Drache/Empfänger/Effekt · LICHT · Stufe 1 · ATK 0 · DEF 0">
            Kartentext.
          </CardDetails>
        </DeckEntry>
      </DeckSection>
      <DeckSection id="zauber" title="Zauber" count={1}>
        <DeckEntry count={1} name="Vom Grab gerufen" label="Schnell" thumbnail={CARD}>
          <CardDetails name="Vom Grab gerufen" image={CARD} facts="Schnellzauber">
            Wähle 1 Monster im Friedhof deines Gegners; verbanne es.
          </CardDetails>
        </DeckEntry>
      </DeckSection>
    </div>
  </div>
);
