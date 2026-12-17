import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StyleConfigure } from "@/components/StyleConfigure";
import { getGarment, garments } from "@/content/garments";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return garments.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const g = getGarment(id);
  return { title: g ? `Configure ${g.name}` : "Style" };
}

export default async function CatalogDetailPage({ params }: Props) {
  const { id } = await params;
  const g = getGarment(id);
  if (!g) notFound();

  return <StyleConfigure garment={g} />;
}
