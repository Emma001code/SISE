"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, revealEase, revealStart } from "@/lib/motion";

type CountUpProps = {
  to: number;
  durationMs?: number;
  suffix?: string;
  className?: string;
};

/** Animates from 0 to `to` when scrolled into view; stops at the target. */
export function CountUp({
  to,
  durationMs = 2600,
  suffix = "",
  className = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const counter = { value: 0 };
      el.textContent = "0";
      gsap.to(counter, {
        value: to,
        duration: durationMs / 1000,
        ease: revealEase,
        scrollTrigger: { trigger: el, start: revealStart, once: true },
        onUpdate: () => { el.textContent = String(Math.round(counter.value)); },
      });
      return () => { el.textContent = String(to); };
    });
    return () => media.revert();
  }, [to, durationMs]);

  return (
    <span className={className}>
      <span ref={ref}>{to}</span>
      {suffix}
    </span>
  );
}
