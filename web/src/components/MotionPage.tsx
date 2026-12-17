"use client";

import { SplitText } from "gsap/SplitText";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { gsap, revealEase, revealStart, ScrollTrigger } from "@/lib/motion";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

type MotionPageProps = {
  as?: "main" | "footer";
  className?: string;
  children: ReactNode;
};

function revealWords(timeline: gsap.core.Timeline, title: HTMLElement, at: number) {
  // Word masks can wrap naturally as fonts load and the viewport changes.
  const label = title.innerText.replace(/\s+/g, " ").trim();
  const split = SplitText.create(title, {
    type: "words",
    mask: "words",
    tag: "span",
    wordsClass: "sise-word",
  });
  // SplitText uses textContent, which joins words across hard line breaks.
  title.setAttribute("aria-label", label);
  timeline.from(split.words, {
    opacity: 0,
    yPercent: 60,
    duration: 1.12,
    // Long headings should move as a phrase, without a long trailing wave.
    stagger: { amount: Math.min(0.36, (split.words.length - 1) * 0.08) },
    onComplete: () => split.revert(),
  }, at);
}

function animatePage(root: HTMLElement) {
  const small = window.matchMedia("(max-width: 47.99rem)").matches;
  const pending = new Map<Element, gsap.core.Timeline>();

  function sequence(trigger: Element) {
    const timeline = gsap.timeline({
      paused: true,
      defaults: { ease: revealEase, duration: 1 },
      onComplete: () => { pending.delete(trigger); },
    });
    pending.set(trigger, timeline);
    return timeline;
  }

  function reveal(timeline: gsap.core.Timeline, item: HTMLElement, at: number) {
    const effect = item.dataset.reveal;
    if (effect === "name") {
      revealWords(timeline, item.querySelector("h2")!, at);
      timeline.from(item.querySelector("span"), { opacity: 0 }, at);
    } else if (effect === "split" || item.matches("h1, h2.font-display, blockquote")) {
      revealWords(timeline, item, at);
    } else if (effect === "rise" || effect === "across") {
      timeline.fromTo(item,
        { clipPath: effect === "rise" ? "inset(100% 0 0 0)" : "inset(0 100% 0 0)" },
        { clipPath: "inset(0% 0% 0 0)", duration: 1.5, clearProps: "clipPath" }, at);
    } else if (effect === "rule") {
      timeline.from(item, { scaleX: 0, transformOrigin: "left", duration: 1.3 }, at);
    } else {
      const buttons = effect === "actions";
      timeline.from(buttons ? item.children : item, {
        opacity: 0,
        y: effect === "wordmark" ? 24 : small ? 8 : 12,
        stagger: buttons ? 0.18 : 0,
        clearProps: "opacity,transform",
      }, at);
    }
  }

  const hero = root.querySelector<HTMLElement>("[data-home-hero]");
  if (hero) {
    hero.dataset.ready = "";
    const timeline = sequence(hero);
    timeline.from(hero.querySelector("img"), { opacity: 0, y: 10 }, 0);
    reveal(timeline, hero.querySelector("[data-reveal]")!, 0.35);
    hero.querySelectorAll<HTMLElement>("h1 > span").forEach((line, i) => {
      revealWords(timeline, line, 0.6 + i * 0.55);
    });
    timeline.from(hero.querySelector("p"), { opacity: 0, y: 12 }, 1.75)
      .from(hero.querySelectorAll("a"), {
        opacity: 0, y: 12, stagger: 0.15, clearProps: "opacity,transform",
      }, 2.1);
  }

  // A sequence owns its direct children. Separate triggers keep stacked
  // mobile sections independent of the height of the preceding section.
  root.querySelectorAll<HTMLElement>("[data-sequence]").forEach((group) => {
    const timeline = sequence(group);
    const kind = group.dataset.sequence;
    if (kind === "atelier") {
      Array.from(group.children).forEach((stage, i) => {
        const at = i * 0.34;
        timeline.from(stage.firstElementChild, { opacity: 0, y: 16, duration: 1.2 }, at)
          .from(stage.lastElementChild, { opacity: 0, y: 8 }, at + 0.36);
      });
      return;
    }

    if (kind === "list") {
      // Keep question links stationary, especially when opening the size guide.
      timeline.from(group.children, {
        opacity: 0, duration: 0.68, stagger: 0.075, clearProps: "opacity",
      });
      return;
    }

    const delay = kind === "profile" && !small
      ? Array.from(group.parentElement!.children).indexOf(group) * 0.32
      : 0;
    group.querySelectorAll<HTMLElement>(":scope > *").forEach((item, i) => {
      reveal(timeline, item, delay + Math.min(i * 0.28, 1.1));
    });
  });

  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => {
    if (!item.parentElement?.hasAttribute("data-sequence") && !hero?.contains(item)) {
      reveal(sequence(item), item, !small && item.dataset.reveal === "form" ? 0.35 : 0);
    }
  });

  // Register after building the timelines, so each trigger is fully measured
  // before the next one starts (including client navigation at a scroll offset).
  for (const [trigger, timeline] of pending) {
    ScrollTrigger.create({
      trigger,
      // The footer wordmark has little space below it on tall screens.
      start: trigger.matches('[data-reveal="wordmark"]') ? "top bottom-=100" : revealStart,
      once: true,
      onEnter: () => timeline.play(),
    });
  }

  const portrait = root.querySelector("[data-story-portrait] img");
  if (portrait) gsap.from(portrait, { scale: 1.06, duration: 2.5, ease: revealEase });

  if (!small) {
    root.querySelectorAll("[data-watermark]").forEach((mark) => {
      gsap.fromTo(mark, { yPercent: -6 }, {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: mark.parentElement, start: "top bottom", end: "bottom top", scrub: 0.8 },
      });
    });
  }

  function showFocused(event: FocusEvent) {
    for (const [group, timeline] of pending) {
      if (group.contains(event.target as Node)) timeline.progress(1);
    }
  }
  root.addEventListener("focusin", showFocused);
  return () => root.removeEventListener("focusin", showFocused);
}

export function MotionPage({ as: Tag = "main", className, children }: MotionPageProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => animatePage(root));
    media.add("(prefers-reduced-motion: reduce)", () => {
      const films = root.querySelectorAll<HTMLVideoElement>("video[autoplay]");
      films.forEach((film) => film.pause());
      return () => {
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          films.forEach((film) => void film.play().catch(() => {}));
        }
      };
    });

    // The shared footer stays mounted across routes. Refresh after layout
    // changes such as a shorter filter result or an expanded FAQ answer.
    let timer: number;
    const observer = Tag === "footer" ? new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 90);
    }) : null;
    observer?.observe(document.body);
    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
      media.revert();
    };
  }, [Tag]);

  return <Tag ref={ref} className={className}>{children}</Tag>;
}
