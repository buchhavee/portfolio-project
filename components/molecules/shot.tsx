"use client";

import { useRef } from "react";
import { Artwork } from "@/components/atoms/artwork";
import type { Chapter } from "@/data/projects";
import { useMockupFit } from "@/hooks/use-mockup-fit";

type Props = {
  shot: Chapter["shots"][number];
  className: string;
};

/** A picture in a case chapter, on its own colour. */
export function Shot({ shot, className }: Props) {
  const box = useRef<HTMLDivElement>(null);
  useMockupFit(box, shot.mockup, Infinity); // Figma lets a mockup grow past its own size here

  return (
    <div
      ref={box}
      style={{ backgroundColor: shot.color }}
      className={`relative overflow-hidden rounded-xl @container-size ${className}`}
    >
      <Artwork project={shot} sizes="(min-width: 768px) 990px, 100vw" />
    </div>
  );
}
