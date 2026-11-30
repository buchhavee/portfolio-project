import Image from "next/image";
import type { Screen as ScreenData } from "@/data/projects";

// Figma: a phone screen is 402:874 with corners 44/874 of its height, a wireframe 300:620 with corners 12 % of its width.
const looks = {
  phone: {
    tall: 82,
    ratio: 874 / 402,
    className:
      "aspect-[402/874] rounded-[10.95%/5.03%] shadow-[0_24px_48px_-8px_rgb(0_0_0/0.12)] after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-black/8",
  },
  wireframe: {
    tall: 80,
    ratio: 620 / 300,
    className: "aspect-[300/620] rounded-[12%/5.8%] shadow-[0_16px_40px_-8px_rgb(0_0_0/0.08)]",
  },
};

type Props = {
  screen: ScreenData;
  /** How many screens share the card. */
  count: number;
};

/** A flat app screen or wireframe in a card. The card must be a size container. */
export function Screen({ screen, count }: Props) {
  const { tall, ratio, className } = looks[screen.kind];

  return (
    <div
      // As tall as in Figma, unless the screens side by side would be wider than the card.
      style={{ height: `min(${tall}cqh, (100cqw - ${count} * 2rem) / ${count} * ${ratio})` }}
      className={`relative shrink-0 overflow-hidden ${className}`}
    >
      <Image src={screen.src} alt={screen.alt} fill sizes="(min-width: 1024px) 240px, 180px" className="object-cover object-top" />
    </div>
  );
}
