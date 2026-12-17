import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGarment, garments } from "@/content/garments";
import { formatNgn } from "@/lib/cart";
import { label, outline, primary } from "../../shared";
import { StyleGallery } from "./StyleGallery";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return garments.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const g = getGarment(id);
  return { title: g?.name ?? "Look" };
}

export default async function LookbookDetailPage({ params }: Props) {
  const { id } = await params;
  const g = getGarment(id);
  if (!g) notFound();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pt-5 pb-4 md:px-10 md:pt-8 lg:px-12">
      <StyleGallery
        key={g.id}
        name={g.name}
        photos={[
          { src: g.imagePrimary, label: "Atelier" },
          { src: g.imageHover, label: "Worn" },
        ]}
      >
        <p className={`${label} font-medium`}>{g.label}</p>
        <h1 className="mt-3 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance md:text-5xl lg:text-[3.5rem]">
          {g.name}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-sise-muted lg:text-lg">
          {g.blurb}
        </p>
        {g.priceNgn != null && (
          <p className="mt-5 text-2xl font-semibold tabular-nums lg:text-3xl">
            {formatNgn(g.priceNgn)}{" "}
            <span className="text-sm font-normal text-sise-muted">/ piece</span>
          </p>
        )}

        <div className="mt-6 border-t border-sise-black/15 pt-6 lg:mt-8 lg:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-medium">Made to measure</h2>
            <Link
              href="/contact/faq#measurements"
              className="text-sm underline decoration-sise-black/30 underline-offset-4 hover:decoration-sise-orange"
            >
              Size guide
            </Link>
          </div>
          <p className="mt-2 max-w-md leading-relaxed text-sise-muted">
            Choose your quantity, add measurements and share design notes on the next page.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Link href={`/catalog/${g.id}`} className={`${primary} min-w-36 grow md:grow-0 lg:min-w-44`}>
              Configure <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/lookbook" className={`${outline} grow md:grow-0`}>
              Back to lookbook
            </Link>
          </div>
        </div>
      </StyleGallery>
    </main>
  );
}
