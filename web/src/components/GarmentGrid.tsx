"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Flip } from "gsap/Flip";
import { gsap, revealEase } from "@/lib/motion";
import { CardReveal } from "@/components/CardReveal";
import { SwapCard } from "@/components/SwapCard";
import {
  filterGarments,
  lookbookFilters,
  type Garment,
  type LookbookFilter,
} from "@/content/garments";

gsap.registerPlugin(Flip);

function onscreenCards(root: HTMLElement) {
  return Array.from(root.querySelectorAll("[data-flip-id]")).filter((card) => {
    const { top, bottom } = card.getBoundingClientRect();
    return top < window.innerHeight && bottom > 0;
  });
}

type GarmentGridProps = {
  garments: Garment[];
  showFilters?: boolean;
  cta?: string;
  /** lookbook = 3-col editorial; catalog = Binye 4-col shop + Pre-order */
  layout?: "lookbook" | "catalog";
};

function formatPrice(ngn?: number) {
  if (ngn == null) return undefined;
  return `₦${ngn.toLocaleString("en-NG")}`;
}

export function GarmentGrid({
  garments,
  showFilters = true,
  cta = "View style ↗",
  layout = "lookbook",
}: GarmentGridProps) {
  const [filter, setFilter] = useState<LookbookFilter>("all");
  const root = useRef<HTMLDivElement>(null);
  const previous = useRef<Flip.FlipState | null>(null);
  const isCatalog = layout === "catalog";

  const visible = useMemo(
    () => filterGarments(garments, filter),
    [garments, filter],
  );

  function changeFilter(next: LookbookFilter) {
    if (filter === next) return;
    if (root.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Offscreen cards should enter locally, never fly in from several rows away.
      previous.current = Flip.getState(onscreenCards(root.current), { simple: true });
    }
    setFilter(next);
  }

  useLayoutEffect(() => {
    if (!previous.current) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!previous.current || !root.current) return;
      Flip.from(previous.current, {
        targets: onscreenCards(root.current),
        duration: 0.72,
        ease: revealEase,
        scale: true,
        simple: true,
        prune: true,
      });
    });
    previous.current = null;
    return () => media.revert();
  }, [filter]);

  return (
    <div ref={root}>
      {showFilters ? (
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter looks"
        >
          {lookbookFilters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => changeFilter(f.id)}
                className={`cursor-pointer border px-4 py-2 text-sm transition motion-reduce:transition-none ${
                  active
                    ? "border-sise-black bg-sise-black text-white"
                    : "border-sise-black/20 bg-transparent text-sise-black hover:border-sise-orange hover:text-sise-orange"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <CardReveal
        filter={filter}
        className={
          isCatalog
            ? `grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-4 md:gap-y-10 lg:grid-cols-4 ${
                showFilters ? "mt-10" : ""
              }`
            : `grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10 ${
                showFilters ? "mt-10" : ""
              }`
        }
      >
        {visible.map((g) => {
          // Catalog: worn image first; Lookbook: atelier → worn swap
          const primary = isCatalog ? g.imageHover : g.imagePrimary;
          const hover = isCatalog ? g.imagePrimary : g.imageHover;
          return (
            <SwapCard
              key={g.id}
              href={isCatalog ? `/catalog/${g.id}` : `/lookbook/${g.id}`}
              name={g.name}
              label={g.label}
              imagePrimary={primary}
              imageHover={hover}
              cta={cta}
              variant={isCatalog ? "shop" : "editorial"}
              badge={isCatalog ? "Pre-order" : undefined}
              priceLabel={isCatalog ? formatPrice(g.priceNgn) : undefined}
              imageFit={
                !isCatalog && g.id === "box-shirt-packaging"
                  ? "contain"
                  : "cover"
              }
              hint={
                isCatalog
                  ? "Hover for atelier view"
                  : g.id === "box-shirt-packaging"
                    ? "Flat lay — hover for shirts"
                    : g.category === "team"
                      ? "Studio — hover to see it worn"
                      : "In the atelier — hover to see it worn"
              }
            />
          );
        })}
      </CardReveal>

      {visible.length === 0 ? (
        <p className="mt-10 text-sm text-sise-muted">
          No looks in this filter yet.
        </p>
      ) : null}
    </div>
  );
}
