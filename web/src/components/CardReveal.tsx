"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, revealEase, revealStart, ScrollTrigger } from "@/lib/motion";

type CardRevealProps = {
  children: ReactNode;
  className: string;
  filter?: string;
};

export function CardReveal({ children, className, filter }: CardRevealProps) {
  const grid = useRef<HTMLDivElement>(null);
  const progress = useRef(new WeakMap<Element, number>());
  const lastFilter = useRef(filter);

  useLayoutEffect(() => {
    const root = grid.current!;
    const positions = progress.current;
    const filtering = lastFilter.current !== filter;
    lastFilter.current = filter;
    const reveals = new Map<Element, gsap.core.Timeline>();
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const compact = window.matchMedia("(max-width: 47.99rem)").matches;
      const cards = Array.from(root.children);
      const controller = new AbortController();
      // Read the layout once, before applying any of the new transforms.
      const inView = filtering ? cards.filter((card) => {
        const bounds = card.getBoundingClientRect();
        return bounds.top < window.innerHeight && bounds.bottom > 0;
      }) : [];

      cards.forEach((card, index) => {
        const previous = positions.get(card) ?? 0;
        if (previous === 1) return;
        // Flip moves the article. Animate its contents separately, so the
        // two transforms never compete when a filter changes mid-reveal.
        const [frame, ...details] = Array.from(card.children);
        const reveal = gsap.timeline({
          paused: true,
          defaults: { ease: revealEase, clearProps: "transform,opacity" },
        })
          .from(frame, { opacity: 0, y: compact ? 12 : 22, duration: 1.15 })
          .from(frame.querySelectorAll("img"), {
            scale: compact ? 1.025 : 1.05,
            duration: 1.65,
          }, 0)
          .from(details, { opacity: 0, y: 8, duration: 0.85, stagger: 0.1 }, 0.4);
        reveals.set(card, reveal);

        function showFocused() {
          reveal.progress(1);
        }
        card.addEventListener("focusin", showFocused, { signal: controller.signal });

        // A surviving card keeps its current pose through a filter change.
        // New results fade in during the 0.72s Flip instead of queuing a second reveal.
        if (previous > 0) {
          reveal.progress(previous).play();
          return;
        }
        if (inView.includes(card)) {
          reveal.duration(0.72).delay(Math.min(index, 3) * 0.06).restart(true);
          return;
        }

        ScrollTrigger.create({
          trigger: card,
          start: revealStart,
          once: true,
          onEnter: () => {
            if (reveal.progress() === 1) return;
            // Derive the stagger from the current row, even after a resize.
            const columns = getComputedStyle(root).gridTemplateColumns.split(" ").length;
            reveal.delay((index % columns) * 0.26).restart(true);
          },
        });
      });
      return () => {
        controller.abort();
        reveals.clear();
      };
    });

    return () => {
      for (const [card, reveal] of reveals) {
        positions.set(card, reveal.progress());
      }
      media.revert();
    };
  }, [filter]);

  return <div ref={grid} className={className}>{children}</div>;
}
