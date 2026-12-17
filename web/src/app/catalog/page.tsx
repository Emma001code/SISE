import type { Metadata } from "next";
import Link from "next/link";
import { GarmentGrid } from "@/components/GarmentGrid";
import { MotionPage } from "@/components/MotionPage";
import { garments } from "@/content/garments";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Browse SISE styles to configure — bulk and made-to-measure from Enugu.",
};

export default function CatalogPage() {
  return (
    <MotionPage className="mx-auto w-full max-w-7xl flex-1 px-5 py-12 md:px-10 md:py-16 lg:px-12">
      <div data-sequence>
        <p className="text-xs uppercase tracking-[0.25em] text-sise-orange">
          Catalog
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-sise-black md:text-5xl lg:text-6xl">
          Choose a style.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-sise-muted md:text-lg">
          Open a style to add notes and measurements, or discuss it on WhatsApp.
        </p>
      </div>

      <div className="mt-10">
        <GarmentGrid garments={garments} layout="catalog" cta="Configure ↗" />
      </div>

      <div className="mt-16 border-t border-sise-black/10 pt-10 text-center">
        <p className="text-sm text-sise-muted">
          Prefer a custom sew conversation?
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex bg-sise-orange px-5 py-3 text-sm font-medium text-white transition hover:bg-sise-black hover:text-white"
        >
          Discuss on WhatsApp ↗
        </Link>
      </div>
    </MotionPage>
  );
}
