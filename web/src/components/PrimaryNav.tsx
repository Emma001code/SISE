"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { mainNav } from "@/content/nav";
import { gsap, revealEase } from "@/lib/motion";
import { NavLink } from "./NavLink";

type OpenMenu = {
  href: string;
  trigger: "hover" | "click";
};

export function PrimaryNav({ pathname, onMenuOpen }: { pathname: string; onMenuOpen: () => void }) {
  const [menu, setMenu] = useState<OpenMenu | null>(null);
  const currentMenu = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const group = currentMenu.current;
    if (!group) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(group.querySelectorAll("a"), {
        opacity: 0.25,
        duration: 0.42,
        stagger: 0.09,
        ease: revealEase,
        clearProps: "opacity",
      });
    });
    return () => media.revert();
  }, [menu?.href]);

  useEffect(() => {
    if (!menu) return;

    function dismiss(event: PointerEvent) {
      if (!currentMenu.current?.contains(event.target as Node)) setMenu(null);
    }

    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const group = currentMenu.current;
      if (group?.contains(document.activeElement)) group.querySelector("button")?.focus();
      setMenu(null);
    }

    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);

  return (
    <nav className="hidden items-center gap-6 md:flex lg:gap-7" aria-label="Primary">
      {mainNav.map(({ label, href, children }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        if (!children) {
          return (
            <NavLink
              key={href}
              href={href}
              label={label}
              active={active}
              className="text-[13px] tracking-[0.02em]"
            />
          );
        }

        const open = menu?.href === href;
        const id = `nav-${label.toLowerCase()}`;
        return (
          <div
            key={href}
            ref={open ? currentMenu : null}
            className="relative"
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              onMenuOpen();
              setMenu({ href, trigger: "hover" });
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setMenu(null);
            }}
            onBlur={(event) => {
              if (open && !event.currentTarget.contains(event.relatedTarget)) setMenu(null);
            }}
          >
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1 text-[13px] tracking-[0.02em] text-sise-black"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => {
                // A click immediately after hovering should keep the links open.
                setMenu(open && menu?.trigger === "click" ? null : { href, trigger: "click" });
              }}
            >
              <span className="relative py-1">
                {label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-sise-orange transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    active || open ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                className={`size-3 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
              >
                <path d="m2 4 4 4 4-4" />
              </svg>
            </button>
            <div
              id={id}
              inert={!open}
              className={`absolute top-full left-0 z-20 w-40 pt-2 transition-opacity duration-200 motion-reduce:transition-none lg:w-44 min-[90rem]:w-60 ${
                open ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <div
                className={`rounded-lg bg-white py-2.5 shadow-[0_6px_24px_rgba(0,0,0,0.07)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out ${
                  open ? "translate-y-0" : "-translate-y-1"
                }`}
              >
                {children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    aria-current={pathname === child.href ? "page" : undefined}
                    onClick={() => setMenu(null)}
                    className="group relative flex items-center px-5 py-2.5 text-sm text-sise-black transition-colors duration-200 hover:text-sise-orange focus-visible:text-sise-orange aria-[current=page]:text-sise-orange motion-reduce:transition-none"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-3 h-px w-2.5 origin-left scale-x-0 bg-current transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                    />
                    <span className="transition-transform duration-200 group-hover:translate-x-2 group-focus-visible:translate-x-2 motion-reduce:transition-none">
                      {child.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
