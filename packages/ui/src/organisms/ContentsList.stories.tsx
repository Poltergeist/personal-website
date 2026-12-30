import type { Story, StoryDefault } from "@ladle/react";
import { ContentsEntry } from "../molecules/ContentsEntry.tsx";
import { ContentsList, ContentsYear } from "./ContentsList.tsx";

export default { title: "Organisms / ContentsList" } satisfies StoryDefault;

export const TwoYears: Story = () => (
  <div className="max-w-measure">
    <ContentsList>
      <ContentsYear year={2026}>
        <ContentsEntry href="#" title="Notes on a quiet website" date={new Date("2026-12-30")} topic="Design" readingTime={7} />
        <ContentsEntry
          href="#"
          title="A much longer title that has to wrap onto a second line on small screens"
          date={new Date("2026-11-04")}
          topic="Writing"
          readingTime={12}
        />
      </ContentsYear>
      <ContentsYear year={2025}>
        <ContentsEntry href="#" title="Choosing a type scale" date={new Date("2025-06-19")} topic="Typography" readingTime={5} />
      </ContentsYear>
    </ContentsList>
  </div>
);
