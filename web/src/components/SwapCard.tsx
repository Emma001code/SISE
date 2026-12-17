"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type SwapCardProps = {
  href: string;
  name: string;
  label: string;
  imagePrimary: string;
  imageHover: string;
  cta?: string;
  hint?: string;
  /** Fit for the resting (primary) image only. Hover always uses cover like other cards. */
  imageFit?: "cover" | "contain";
  /** Binye-style badge on the media, e.g. "Pre-order" */
  badge?: string;
  /**
   * editorial — lookbook (taller copy, display title)
   * shop — Binye catalog (4:5 frame, name + price row)
   */
  variant?: "editorial" | "shop";
  priceLabel?: string;
};

/** Binye-style framed card: hover (desktop) / tap (mobile) swaps image. */
export function SwapCard({
  href,
  name,
  label,
  imagePrimary,
  imageHover,
  cta = "View style ↗",
  hint = "Hover or tap to see it worn",
  imageFit = "cover",
  badge,
  variant = "editorial",
  priceLabel,
}: SwapCardProps) {
  const [showHover, setShowHover] = useState(false);
  const primaryFit =
    imageFit === "contain" ? "object-contain" : "object-cover";
  const isShop = variant === "shop";

  return (
    <article data-flip-id={href} className="group flex flex-col">
      <Link
        href={href}
        className={`relative block overflow-hidden bg-sise-black/5 ${
          isShop ? "aspect-[4/5]" : "aspect-[3/4]"
        }`}
        onMouseEnter={() => setShowHover(true)}
        onMouseLeave={() => setShowHover(false)}
        onClick={(e) => {
          if (
            typeof window !== "undefined" &&
            window.matchMedia("(hover: none)").matches
          ) {
            if (!showHover) {
              e.preventDefault();
              setShowHover(true);
            }
          }
        }}
      >
        <Image
          src={imagePrimary}
          alt=""
          fill
          className={primaryFit}
          sizes={
            isShop
              ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
        />
        <Image
          src={imageHover}
          alt=""
          fill
          className={`object-cover motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-in-out ${
            showHover ? "opacity-100" : "opacity-0"
          }`}
          sizes={
            isShop
              ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
        />

        {badge ? (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-between p-3 md:p-3.5">
            <span className="bg-sise-cream/90 px-1.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-sise-black">
              {badge}
            </span>
          </div>
        ) : null}

        {!isShop ? (
          <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.18em] text-white/90 drop-shadow md:text-white/80">
            {showHover ? "Worn / finished" : hint}
          </span>
        ) : null}
      </Link>

      {isShop ? (
        <div className="mt-3.5 flex flex-col gap-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[15px] font-medium leading-snug text-sise-black">
              <Link href={href} className="transition hover:text-sise-orange">
                {name}
              </Link>
            </h3>
            {priceLabel ? (
              <span className="shrink-0 text-[15px] text-sise-black">
                {priceLabel}
              </span>
            ) : null}
          </div>
          <p className="text-[12px] text-sise-muted">{label}</p>
          <Link
            href={href}
            className="mt-1.5 inline-flex text-sm text-sise-black/80 transition hover:text-sise-orange"
          >
            {cta}
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-sise-muted">
            {label}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-sise-black md:text-[1.65rem]">
            <Link href={href} className="transition hover:text-sise-orange">
              {name}
            </Link>
          </h3>
          <Link
            href={href}
            className="mt-2 inline-flex text-sm text-sise-black/80 transition-colors hover:text-sise-orange"
          >
            {cta}
          </Link>
        </>
      )}
    </article>
  );
}
