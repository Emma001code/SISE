"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, revealEase } from "@/lib/motion";
import { mainNav } from "@/content/nav";
import { site } from "@/content/site";
import { CartDrawer, HeaderCartButton } from "./CartBar";
import { IconMail, IconPhone, IconPin } from "./ContactIcons";
import { PrimaryNav } from "./PrimaryNav";

/**
 * Logo left · nav left of the hamburger · circular hamburger opens an
 * Opecson-style right contact drawer (not a full-page nav overlay).
 */
export function Header() {
  const pathname = usePathname();
  return <HeaderContent key={pathname} pathname={pathname} />;
}

function HeaderContent({ pathname }: { pathname: string }) {
  const [contactOpen, setContactOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLElement>(null);
  const cart = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!contactOpen) return;
    const media = gsap.matchMedia(drawer);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("h2, li", {
        delay: 0.12,
        opacity: 0,
        duration: 0.52,
        stagger: 0.06,
        ease: revealEase,
        clearProps: "opacity",
      });
    });
    return () => media.revert();
  }, [contactOpen]);

  useEffect(() => {
    if (!contactOpen) return;
    const opener = document.activeElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = originalOverflow;
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [contactOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-sise-black/[0.06] bg-sise-cream/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 md:h-[4.25rem] md:px-10 lg:px-12">
          <Link
            href="/"
            className="relative z-12 flex h-12 shrink-0 items-center md:h-16"
            aria-label={site.name}
          >
            <Image
              src={site.logo}
              alt={`${site.name} — ${site.fullName}`}
              width={180}
              height={56}
              loading="eager"
              className="h-full w-auto object-contain object-left"
            />
          </Link>

          <div className="ml-auto flex items-center gap-3 md:gap-4 lg:gap-6">
            <PrimaryNav pathname={pathname} onMenuOpen={() => cart.current?.hidePopover?.()} />
            <HeaderCartButton />

            <button
              type="button"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sise-black/15 bg-sise-cream transition hover:border-sise-orange hover:bg-sise-orange/10"
              aria-label="Open contact"
              aria-expanded={contactOpen}
              aria-controls="contact-drawer"
              onClick={() => setContactOpen(true)}
            >
              <span className="sr-only">Contact</span>
              <MenuIcon open={contactOpen} />
            </button>
          </div>
        </div>
      </header>

      <CartDrawer ref={cart} />

      {/* Opecson-style dim: dark panel sweeps in from the right with the drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-sise-black/20 motion-safe:transition-opacity motion-safe:duration-300 ${
          contactOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!contactOpen}
        onClick={() => setContactOpen(false)}
      />

      {/* Right contact drawer — Opecson pattern */}
      <aside
        ref={drawer}
        id="contact-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Contact us"
        inert={!contactOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape") setContactOpen(false);
        }}
        className={`fixed inset-y-0 right-0 z-[70] flex w-[min(100%,22.5rem)] flex-col bg-white motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-in-out md:w-[min(100%,26rem)] ${
          contactOpen ? "translate-x-0 shadow-2xl shadow-sise-black/20" : "translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between gap-4 px-5 pt-5 md:px-6 md:pt-6">
          <Link
            href="/"
            className="min-w-0"
            onClick={() => setContactOpen(false)}
          >
            <Image
              src={site.logo}
              alt={site.name}
              width={180}
              height={64}
              className="h-12 w-auto object-contain object-left md:h-14"
            />
          </Link>
          <button
            ref={closeButton}
            type="button"
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center text-sise-orange transition hover:bg-sise-orange/10"
            aria-label="Close contact"
            onClick={() => setContactOpen(false)}
          >
            <MenuIcon open={contactOpen} />
          </button>
        </div>
        {/* Line sits under full logo incl. “STITCH IN SPACE ENUGU” */}
        <div className="mt-4 border-b border-sise-black/10" />

        <div className="flex-1 overflow-y-auto px-5 py-8 md:px-6">
          <h2 className="text-xl font-semibold tracking-tight text-sise-black md:text-2xl">
            Contact Us
          </h2>

          <ul className="mt-8 flex flex-col gap-5">
            <li>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 text-[15px] leading-snug text-sise-black transition hover:text-sise-orange"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-sise-orange text-white">
                  <IconPin className="h-4 w-4" />
                </span>
                <span className="pt-1.5">{site.address}</span>
              </a>
            </li>

            {site.phones.map((phone) => (
              <li key={phone}>
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex items-start gap-3.5 text-[15px] leading-snug text-sise-black transition hover:text-sise-orange"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-sise-orange text-white">
                    <IconPhone className="h-4 w-4" />
                  </span>
                  <span className="pt-1.5">{phone}</span>
                </a>
              </li>
            ))}

            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-3.5 text-[15px] leading-snug text-sise-black transition hover:text-sise-orange"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-sise-orange text-white">
                  <IconMail className="h-4 w-4" />
                </span>
                <span className="pt-1.5 break-all">{site.email}</span>
              </a>
            </li>
          </ul>

          {/* Mobile-only page links — desktop uses the top nav */}
          <nav
            className="mt-10 border-t border-sise-black/10 pt-6 md:hidden"
            aria-label="Mobile"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-sise-muted">
              Explore
            </p>
            <ul className="mt-2">
              {mainNav.map((item) => (
                <li key={item.href}>
                  {item.children && (
                    <p className="mt-4 mb-1 text-[11px] tracking-[0.2em] text-sise-muted uppercase">
                      {item.label}
                    </p>
                  )}
                  {(item.children ?? [item]).map(({ href, label }) => (
                    <Link
                      key={href}
                      href={href}
                      aria-current={pathname === href ? "page" : undefined}
                      onClick={() => setContactOpen(false)}
                      className="block py-2 text-[15px] text-sise-black transition-colors hover:text-sise-orange aria-[current=page]:text-sise-orange"
                    >
                      {label}
                    </Link>
                  ))}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  const bar = "absolute h-[1.5px] w-4 bg-current motion-safe:transition-transform motion-safe:duration-300";
  return (
    <span aria-hidden="true" className="relative grid size-4 place-items-center">
      <span className={`${bar} ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
      <span className={`${bar} ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
    </span>
  );
}
