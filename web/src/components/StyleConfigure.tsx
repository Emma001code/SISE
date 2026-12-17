"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Garment } from "@/content/garments";
import { site } from "@/content/site";
import {
  formatNgn,
  LOWER_MEASUREMENT_KEYS,
  MEASUREMENT_LABELS,
  UPPER_MEASUREMENT_KEYS,
  whatsappDiscussUrl,
  type Measurements,
} from "@/lib/cart";
import { playCartChime } from "@/lib/cartChime";
import { CartBar } from "./CartBar";
import { useCart } from "./CartProvider";

type StyleConfigureProps = {
  garment: Garment;
};

export function StyleConfigure({ garment }: StyleConfigureProps) {
  const { addLine, ready } = useCart();
  const [qty, setQty] = useState(1);
  const [designNotes, setDesignNotes] = useState("");
  const [measurements, setMeasurements] = useState<Measurements>({});
  const [showStudio, setShowStudio] = useState(false);
  const [added, setAdded] = useState(false);
  const addedTimeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(addedTimeout.current), []);

  const unit = garment.priceNgn ?? 0;
  const lineTotal = unit * qty;
  const wornSrc = garment.imageHover;
  const studioSrc = garment.imagePrimary;
  const activeSrc = showStudio ? studioSrc : wornSrc;

  const discussHref = useMemo(
    () => whatsappDiscussUrl(site.whatsapp, garment.name),
    [garment.name],
  );

  function setMeasurement(key: keyof Measurements, value: string) {
    setMeasurements((prev) => ({ ...prev, [key]: value }));
  }

  function handleAdd() {
    addLine({
      garmentId: garment.id,
      name: garment.name,
      label: garment.label,
      image: wornSrc,
      unitPriceNgn: unit,
      qty,
      designNotes,
      measurements,
    });
    setAdded(true);
    window.clearTimeout(addedTimeout.current);
    addedTimeout.current = window.setTimeout(() => setAdded(false), 2200);
    playCartChime();
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-12 md:px-10 md:py-16 lg:px-12">
      <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
        {/* Media — worn by default; studio on tap */}
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-sise-black/5">
            <Image
              src={activeSrc}
              alt={
                showStudio
                  ? `${garment.name} — atelier`
                  : `${garment.name} — worn`
              }
              fill
              loading="eager"
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.18em] text-white/90 drop-shadow">
              {showStudio ? "Atelier / production" : "Worn / finished"}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowStudio((v) => !v)}
            className="mt-3 text-sm text-sise-muted underline decoration-sise-black/20 underline-offset-4 transition hover:text-sise-orange"
          >
            {showStudio
              ? "Worn view: tap to see finished"
              : "Studio view: tap to see more"}
          </button>
        </div>

        {/* Configure panel */}
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-sise-muted">
            {garment.label}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-sise-black md:text-5xl">
            {garment.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-sise-muted">
            {garment.blurb}
          </p>
          {unit > 0 ? (
            <p className="mt-4 text-lg font-medium text-sise-black">
              {formatNgn(unit)}{" "}
              <span className="text-sm font-normal text-sise-muted">
                / piece
              </span>
            </p>
          ) : null}

          {/* Qty */}
          <div className="mt-8 flex items-center gap-3">
            <span className="text-sm text-sise-muted">Qty</span>
            <div className="inline-flex items-stretch border border-sise-black/20">
              <button
                type="button"
                aria-label="Decrease quantity"
                className="px-3.5 py-2 text-lg leading-none transition hover:bg-sise-black hover:text-white"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="min-w-10 border-x border-sise-black/20 px-3 py-2 text-center text-sm tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                className="px-3.5 py-2 text-lg leading-none transition hover:bg-sise-black hover:text-white"
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
          </div>

          {/* Design notes */}
          <label className="mt-8 block">
            <span className="text-sm font-medium text-sise-black">
              Your design
            </span>
            <textarea
              value={designNotes}
              onChange={(e) => setDesignNotes(e.target.value)}
              rows={4}
              placeholder="Add fabric preference, fit changes or a note for the studio..."
              className="mt-2 w-full resize-y border border-sise-black/20 bg-transparent px-3.5 py-3 text-sm text-sise-black placeholder:text-sise-muted/70 outline-none transition focus:border-sise-orange"
            />
          </label>
          <p className="mt-2 text-xs text-sise-muted">
            Design reference attachments come in a later polish step — describe
            fabrics and refs in the note for now.
          </p>

          {/* Measurements */}
          <div className="mt-10 border-t border-sise-black/10 pt-8">
            <h2 className="font-display text-2xl font-semibold text-sise-black">
              Your measurements (cm)
            </h2>
            <p className="mt-2 text-sm text-sise-muted">
              Use a flexible tape. Leave blank any field that does not apply.
            </p>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-sise-muted">
                Trousers / lower
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {LOWER_MEASUREMENT_KEYS.map((key) => (
                  <label key={key} className="block text-sm">
                    <span className="text-sise-muted">
                      {MEASUREMENT_LABELS[key]}
                    </span>
                    <span className="relative mt-1 block">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={measurements[key] ?? ""}
                        onChange={(e) => setMeasurement(key, e.target.value)}
                        placeholder="0"
                        className="w-full border border-sise-black/20 bg-transparent py-2 pl-3 pr-10 outline-none transition focus:border-sise-orange"
                      />
                      <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-sise-muted">
                        cm
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-sise-muted">
                Top / upper
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {UPPER_MEASUREMENT_KEYS.map((key) => (
                  <label key={key} className="block text-sm">
                    <span className="text-sise-muted">
                      {MEASUREMENT_LABELS[key]}
                    </span>
                    <span className="relative mt-1 block">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={measurements[key] ?? ""}
                        onChange={(e) => setMeasurement(key, e.target.value)}
                        placeholder="0"
                        className="w-full border border-sise-black/20 bg-transparent py-2 pl-3 pr-10 outline-none transition focus:border-sise-orange"
                      />
                      <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-sise-muted">
                        cm
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={handleAdd}
              disabled={!ready}
              className="inline-flex items-center justify-center bg-sise-orange px-5 py-3 text-sm font-medium text-white transition hover:bg-sise-black hover:text-white"
            >
              {added
                ? "Added to cart ✓"
                : `Add to cart${unit > 0 ? ` — ${formatNgn(lineTotal)}` : ""}`}
            </button>
            <a
              href={discussHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-sise-black px-5 py-3 text-sm font-medium text-sise-black transition hover:bg-sise-black hover:text-white"
            >
              Discuss this piece on WhatsApp
            </a>
          </div>

          <Link
            href="/catalog"
            className="mt-6 inline-flex text-sm text-sise-muted transition hover:text-sise-orange"
          >
            ← Back to catalog
          </Link>
        </div>
      </div>
      <CartBar added={added} />
    </main>
  );
}
