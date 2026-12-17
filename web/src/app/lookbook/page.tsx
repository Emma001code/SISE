import type { Metadata } from "next";
import { GarmentGrid } from "@/components/GarmentGrid";
import { MotionPage } from "@/components/MotionPage";
import { garments } from "@/content/garments";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "See SISE garments from the Enugu atelier — production to worn.",
};

export default function LookbookPage() {
  return (
    <MotionPage className="mx-auto w-full max-w-7xl flex-1 px-5 py-12 md:px-10 md:py-16 lg:px-12">
      <div data-sequence>
        <p className="text-xs uppercase tracking-[0.25em] text-sise-orange">
          Lookbook
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-sise-black md:text-5xl lg:text-6xl">
          See it worn.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-sise-muted md:text-lg">
          Hover or tap each frame to move from the atelier to the finished look.
        </p>
      </div>

      <div className="mt-10">
        <GarmentGrid garments={garments} cta="View style ↗" />
      </div>
    </MotionPage>
  );
}
