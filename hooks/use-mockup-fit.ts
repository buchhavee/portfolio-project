import { type RefObject, useLayoutEffect } from "react";
import type { Mockup } from "@/data/projects";
import { mockupFit } from "@/lib/orbit";

/** Keeps --art-scale on the box, so a mockup in it fits the way it does in the ring's cards. */
export function useMockupFit(box: RefObject<HTMLElement | null>, mockup?: Mockup, max = 1) {
  useLayoutEffect(() => {
    const el = box.current;
    if (!mockup || !el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      el.style.setProperty("--art-scale", String(mockupFit(mockup, width, height, max)));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [box, mockup, max]);
}
