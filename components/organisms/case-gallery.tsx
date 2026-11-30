import type { CSSProperties } from "react";
import { Screen } from "@/components/molecules/screen";
import { Shot } from "@/components/molecules/shot";
import type { Block, Card } from "@/data/projects";

type Gallery = Extract<Block, { type: "gallery" }>;
type Decisions = Extract<Block, { type: "decisions" }>;

const screenCard = "flex items-center justify-center gap-6 overflow-hidden rounded-xl @container-size";

function GalleryCard({ card, height }: { card: Card; height: string }) {
  // Figma's widths share out the row on wide screens. Below that the grid decides.
  const share: CSSProperties = { flexGrow: card.grow, flexBasis: 0 };

  if ("colors" in card)
    return (
      <div style={share} className="flex h-30 overflow-hidden rounded-xl md:col-span-2 lg:h-140 lg:flex-col">
        {card.colors.map(([hex, weight]) => (
          <div key={hex} style={{ backgroundColor: hex, flexGrow: weight }} />
        ))}
      </div>
    );

  // Two screens side by side, or a card alone in its row, take the full width below lg.
  const span = "screens" in card && card.screens.length > 1 ? "md:col-span-2" : "md:only:col-span-2";

  if ("screens" in card)
    return (
      <div style={{ ...share, backgroundColor: card.fill }} className={`${screenCard} ${height} ${span}`}>
        {card.screens.map((screen) => (
          <Screen key={screen.src} screen={screen} count={card.screens.length} />
        ))}
      </div>
    );

  return (
    <div style={share} className={`${height} ${span}`}>
      <Shot shot={{ ...card, color: card.fill }} className="size-full" />
    </div>
  );
}

/** Rows of rounded cards with screens, colours or a picture. */
export function CaseGallery({ rows, tall }: Pick<Gallery, "rows" | "tall">) {
  const height = tall ? "h-110 lg:h-150" : "h-110 lg:h-140";

  return (
    <div className="flex flex-col gap-4 px-4 pt-4 md:px-6">
      {rows.map((row, i) => (
        <div key={i} className="grid grid-flow-row-dense gap-4 md:grid-cols-2 lg:flex">
          {row.map((card, j) => (
            <GalleryCard key={j} card={card} height={height} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Key design decisions: text on the left, a card with screens on the right. */
export function CaseDecisions({ items }: Pick<Decisions, "items">) {
  return (
    <div className="flex flex-col gap-12 px-4 pt-4 md:px-6 lg:gap-24">
      {items.map((item) => (
        <div key={item.title} className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-16 lg:pl-22">
          <div className="lg:w-100 lg:shrink-0">
            <h3 className="text-h3 md:text-h2">{item.title}</h3>
            <p className="mt-4 text-body text-text-secondary">{item.text}</p>
          </div>
          <div style={{ backgroundColor: item.fill }} className={`${screenCard} h-110 lg:h-160 lg:flex-1`}>
            {item.screens.map((screen) => (
              <Screen key={screen.src} screen={screen} count={item.screens.length} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
