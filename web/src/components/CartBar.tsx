"use client";

import Image from "next/image";
import type { Ref } from "react";
import { site } from "@/content/site";
import {
  cartItemCount,
  cartLineTotal,
  cartSubtotal,
  formatNgn,
  MEASUREMENT_LABELS,
  whatsappOrderUrl,
  type CartLine,
  type MeasurementKey,
} from "@/lib/cart";
import { useCart } from "./CartProvider";
import { WhatsAppIcon } from "./WhatsAppIcon";

function CartItem({ line }: { line: CartLine }) {
  const { updateQuantity, removeLine } = useCart();
  const measurements = Object.entries(line.measurements).filter(([, value]) =>
    value.trim(),
  );
  const notes = line.designNotes.trim();
  const stepperButton =
    "size-9 cursor-pointer text-lg transition-colors hover:bg-sise-orange/15 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <li className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-start gap-x-3 gap-y-2 py-4 wrap-anywhere">
      <Image
        src={line.image}
        alt=""
        width={52}
        height={68}
        className="h-17 w-13 rounded-md object-cover"
      />
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 leading-tight">
          <h3 className="flex-[1_1_8rem] font-medium">{line.name}</h3>
          <span className="font-semibold tabular-nums">
            {formatNgn(cartLineTotal(line))}
          </span>
        </div>
        <p className="mt-1 text-xs text-sise-muted">
          {line.label}
          {line.qty > 1 && ` · ${formatNgn(line.unitPriceNgn)} each`}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-1">
          <div className="inline-flex items-center rounded-md border border-sise-black/15 bg-white">
            <button
              type="button"
              aria-label={`Decrease quantity of ${line.name}`}
              disabled={line.qty <= 1}
              className={stepperButton}
              onClick={() => updateQuantity(line.id, line.qty - 1)}
            >
              −
            </button>
            <span className="min-w-7 text-center text-sm tabular-nums">{line.qty}</span>
            <button
              type="button"
              aria-label={`Increase quantity of ${line.name}`}
              className={stepperButton}
              onClick={() => updateQuantity(line.id, line.qty + 1)}
            >
              +
            </button>
          </div>
          <button
            type="button"
            aria-label={`Remove ${line.name}`}
            onClick={() => removeLine(line.id)}
            className="flex min-h-9 cursor-pointer items-center gap-1 text-xs font-medium text-red-700 hover:underline"
          >
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
            </svg>
            Remove
          </button>
        </div>
      </div>
      {notes || measurements.length > 0 ? (
        <details className="col-span-2 min-w-0 text-sm">
          <summary className="w-fit cursor-pointer py-1 text-xs font-medium marker:text-sise-orange">
            {notes && measurements.length
              ? "Measurements & notes"
              : notes ? "Design notes" : "Measurements"}
          </summary>
          {measurements.length > 0 && (
            <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
              {measurements.map(([key, value]) => (
                <li key={key}>
                  {MEASUREMENT_LABELS[key as MeasurementKey]}: {value} cm
                </li>
              ))}
            </ul>
          )}
          {notes && <p className="mt-2 whitespace-pre-wrap">{notes}</p>}
        </details>
      ) : null}
    </li>
  );
}

const drawerId = "shopping-cart";
const cartSurface =
  "configure-cart fixed z-40 overflow-hidden border-t-2 border-sise-orange bg-sise-cream text-sise-black shadow-[0_6px_32px_rgba(10,10,10,0.16)] ring-1 ring-sise-black/10";

function CartIcon({ count, added }: { count: number; added?: boolean }) {
  return (
    <span
      key={count}
      aria-hidden="true"
      className={`relative inline-flex shrink-0 ${added ? "cart-added" : ""}`}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h3l2.7 12.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L22 7H6" />
        <circle cx="10" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
      </svg>
      <span className="absolute -top-2 left-3.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-sise-orange px-1 text-xs font-semibold text-sise-black">
        {count > 99 ? "99+" : count}
      </span>
    </span>
  );
}

export function HeaderCartButton() {
  const { lines } = useCart();
  const count = cartItemCount(lines);
  return (
    <button
      type="button"
      popoverTarget={drawerId}
      aria-controls={drawerId}
      aria-label={`Shopping cart, ${count} ${count === 1 ? "item" : "items"}`}
      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-sise-orange/10 focus-visible:outline-sise-orange"
    >
      <CartIcon count={count} />
    </button>
  );
}

function CartToggle({ open, added }: { open: boolean; added?: boolean }) {
  const { lines } = useCart();
  const count = cartItemCount(lines);
  const total = formatNgn(cartSubtotal(lines));
  return (
    <button
      type="button"
      popoverTarget={drawerId}
      popoverTargetAction={open ? "hide" : "show"}
      aria-expanded={open}
      aria-controls={drawerId}
      className="flex h-15 w-full cursor-pointer items-center gap-2 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sise-orange"
    >
      <CartIcon count={count} added={added} />
      <span aria-live="polite" aria-atomic="true" className="ml-3 min-w-0 font-semibold tabular-nums wrap-anywhere">
        {open ? "Your cart" : total}
        <span className="sr-only">
          {`, ${count} ${count === 1 ? "item" : "items"}${open ? `, ${total}` : ""}`}
        </span>
      </span>
      <span className="ml-auto flex shrink-0 items-center gap-1 text-sm font-medium">
        {open ? "Hide cart" : "View cart"}
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className={`size-5 ${open ? "rotate-180" : ""}`}>
          <path d="m4 13 6-6 6 6" />
        </svg>
      </span>
    </button>
  );
}

export function CartBar({ added }: { added: boolean }) {
  return (
    <div className={`${cartSurface} configure-cart-bar`}>
      <div className="px-4 sm:px-5">
        <CartToggle open={false} added={added} />
      </div>
    </div>
  );
}

export function CartDrawer({ ref }: { ref: Ref<HTMLElement> }) {
  const { lines, ready } = useCart();
  const total = formatNgn(cartSubtotal(lines));

  return (
    <aside
      ref={ref}
      id={drawerId}
      popover="auto"
      aria-label="Shopping cart"
      className={cartSurface}
      onToggle={(event) => {
        if (event.newState === "open") {
          event.currentTarget.querySelector("button")?.focus({ preventScroll: true });
        }
      }}
      onBlur={({ currentTarget, relatedTarget }) => {
        if (!relatedTarget || currentTarget.contains(relatedTarget)) return;
        // Let the native toggle handle a second click on its own trigger.
        if (relatedTarget instanceof HTMLButtonElement && relatedTarget.popoverTargetElement === currentTarget) return;
        currentTarget.hidePopover();
      }}
    >
      <div className="px-4 sm:px-5">
        <CartToggle open />
        <div className="configure-cart-body border-t border-sise-black/15">
          {lines.length === 0 ? (
            <p className="py-6 text-center text-sm text-sise-muted">
              {ready ? "Your cart is empty. Add a style to get started." : "Loading cart…"}
            </p>
          ) : (
            <>
              <ul aria-label="Cart items" className="min-h-0 divide-y divide-sise-black/10">
                {lines.map((line) => <CartItem key={line.id} line={line} />)}
              </ul>
              <div className="shrink-0 border-t border-sise-black/15 py-4">
                <div className="flex flex-wrap items-center justify-between gap-x-2 text-lg font-semibold">
                  <span>Total</span>
                  <span className="tabular-nums">{total}</span>
                </div>
                <p className="mt-1 text-sm text-sise-muted">Delivery fee not included</p>
                <a
                  href={whatsappOrderUrl(site.whatsapp, lines)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 text-base font-semibold text-sise-black transition-colors hover:bg-[#20c25e]"
                >
                  <WhatsAppIcon />
                  Order via WhatsApp
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
