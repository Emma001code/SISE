"use client";

import Link from "next/link";

type NavLinkProps = {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
  className?: string;
};

/** Binye-style label with animated underline on hover / active. */
export function NavLink({
  href,
  label,
  active,
  onClick,
  className = "",
}: NavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative inline-flex items-center py-1 text-[15px] tracking-[0.02em] text-sise-black motion-safe:transition-colors hover:text-sise-orange ${className}`}
    >
      {label}
      <span
        aria-hidden
        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-sise-orange motion-safe:transition-transform duration-300 ease-out ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
        }`}
      />
    </Link>
  );
}
