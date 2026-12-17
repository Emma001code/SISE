"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { site } from "@/content/site";
import {
  cartItemCount,
  cartLineTotal,
  cartSubtotal,
  formatNgn,
  MEASUREMENT_LABELS,
  whatsappOrderUrl,
  type MeasurementKey,
} from "@/lib/cart";

export default function CartPage() {
  const { lines, removeLine, clear, ready } = useCart();
  const count = cartItemCount(lines);
  const total = cartSubtotal(lines);
  const waHref = whatsappOrderUrl(site.whatsapp, lines);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 md:px-10 md:py-16 lg:px-12">
      <p className="text-xs uppercase tracking-[0.25em] text-sise-orange">
        Cart
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-sise-black md:text-5xl">
        Your order
      </h1>
      <p className="mt-3 text-sm text-sise-muted">
        Review lines, then send everything to SISE on WhatsApp. No online payment
        — we confirm and sew from there.
      </p>

      {!ready ? (
        <p className="mt-10 text-sm text-sise-muted">Loading cart…</p>
      ) : count === 0 ? (
        <div className="mt-10">
          <p className="text-base text-sise-muted">Your cart is empty.</p>
          <Link
            href="/catalog"
            className="mt-6 inline-flex bg-sise-orange px-5 py-3 text-sm font-medium text-white transition hover:bg-sise-black hover:text-white"
          >
            Browse catalog ↗
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-10 divide-y divide-sise-black/10 border-y border-sise-black/10">
            {lines.map((line) => {
              const filled = Object.entries(line.measurements).filter(
                ([, v]) => v && String(v).trim(),
              );
              return (
                <li key={line.id} className="flex gap-4 py-6">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-sise-black/5">
                    <Image
                      src={line.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-sise-muted">
                          {line.label}
                        </p>
                        <h2 className="mt-0.5 font-display text-xl font-semibold text-sise-black">
                          {line.name}
                        </h2>
                      </div>
                      <p className="shrink-0 text-sm font-medium">
                        {formatNgn(cartLineTotal(line))}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-sise-muted">
                      Qty {line.qty}
                      {line.unitPriceNgn > 0
                        ? ` · ${formatNgn(line.unitPriceNgn)} each`
                        : ""}
                    </p>
                    {line.designNotes.trim() ? (
                      <p className="mt-2 text-sm text-sise-black/80">
                        <span className="text-sise-muted">Notes: </span>
                        {line.designNotes}
                      </p>
                    ) : null}
                    {filled.length > 0 ? (
                      <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-0.5 text-xs text-sise-muted sm:grid-cols-3">
                        {filled.map(([key, value]) => (
                          <li key={key}>
                            {MEASUREMENT_LABELS[key as MeasurementKey]}: {value}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => removeLine(line.id)}
                      className="mt-3 text-xs text-sise-muted underline underline-offset-2 transition hover:text-sise-orange"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex items-center justify-between gap-4">
            <p className="text-sm text-sise-muted">
              {count} {count === 1 ? "item" : "items"}
            </p>
            <p className="text-lg font-medium text-sise-black">
              Total {formatNgn(total)}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-sise-orange px-5 py-3 text-sm font-medium text-white transition hover:bg-sise-black hover:text-white"
            >
              Send order on WhatsApp ↗
            </a>
            <button
              type="button"
              onClick={clear}
              className="inline-flex items-center justify-center border border-sise-black/20 px-5 py-3 text-sm text-sise-black transition hover:border-sise-orange hover:text-sise-orange"
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </main>
  );
}
