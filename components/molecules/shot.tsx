"use client";

import { useRef } from "react";
import { Artwork } from "@/components/atoms/artwork";
import type { Picture } from "@/data/projects";
import { useMockupFit } from "@/hooks/use-mockup-fit";

type Props = {
  shot: { color?: string } & Picture;
  className: string;
};

/** A picture in a case gallery, on its own colour. */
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
