export type GarmentCategory =
  | "agbada"
  | "senator"
  | "box-shirt"
  | "ankara"
  | "asoke-cap"
  | "team";

export type LookbookFilter = "all" | "ankara" | "native" | "bulk";

export type Garment = {
  id: string;
  name: string;
  category: GarmentCategory;
  /** Small uppercase card eyebrow, e.g. ANKARA / OCCASION */
  label: string;
  blurb: string;
  priceNgn?: number;
  imagePrimary: string;
  imageHover: string;
  featuredOnHome?: boolean;
  /** Sort order on home featured row */
  homeOrder?: number;
};

/**
 * Image pairs for Binye-style swap cards.
 * Default: primary = production / machine, hover = worn / mannequin.
 * Box shirt home card: flat-lay box → three shirts.
 */
export const garments: Garment[] = [
  {
    id: "ankara-set-1",
    name: "Ankara Wrap Dress",
    category: "ankara",
    label: "Ankara / Occasion",
    blurb: "Wax print presence for occasions.",
    priceNgn: 38000,
    featuredOnHome: true,
    homeOrder: 1,
    imagePrimary: "/garments/ankara/ankara-1.jpg",
    imageHover: "/garments/ankara/ankara-2.jpg",
  },
  {
    id: "ankara-set-2",
    name: "Ankara Studio Set",
    category: "ankara",
    label: "Ankara / Occasion",
    blurb: "Bold print, cut for celebration and everyday pride.",
    priceNgn: 42000,
    imagePrimary: "/garments/ankara/ankara-2.jpg",
    imageHover: "/garments/ankara/ankara-3.jpg",
  },
  {
    id: "maroon-senator",
    name: "Tailored Senator Set",
    category: "senator",
    label: "Native / Occasion",
    blurb: "From the mannequin to worn — senator elegance.",
    priceNgn: 55000,
    featuredOnHome: true,
    homeOrder: 2,
    imagePrimary: "/garments/senators/senator-mannequin.jpeg",
    imageHover: "/garments/senators/senator-worn.jpeg",
  },
  {
    id: "blue-senator",
    name: "Light Blue Striped Senator",
    category: "senator",
    label: "Native / Occasion",
    blurb: "Clean stripes, tailored in Enugu.",
    priceNgn: 52000,
    imagePrimary: "/garments/senators/blue-machine.png",
    imageHover: "/garments/senators/blue-worn.jpg",
  },
  {
    id: "red-senator",
    name: "Red Senator",
    category: "senator",
    label: "Native / Occasion",
    blurb: "Bold colour, classic senator cut.",
    priceNgn: 52000,
    imagePrimary: "/garments/senators/red-machine.png",
    imageHover: "/garments/senators/red-worn.jpeg",
  },
  {
    id: "floral-senator",
    name: "Floral Senator",
    category: "senator",
    label: "Native / Occasion",
    blurb: "Maroon floral elegance from atelier to worn.",
    priceNgn: 58000,
    imagePrimary: "/garments/senators/senator-extra-2.jpg",
    imageHover: "/garments/senators/senator-extra-worn.jpg",
  },
  {
    id: "box-shirt-packaging",
    name: "Box Shirt & Trousers",
    category: "box-shirt",
    label: "Modern Ready-to-Wear",
    blurb: "Premium packaging to finished shirts — made in the SISE atelier.",
    priceNgn: 45000,
    featuredOnHome: true,
    homeOrder: 3,
    imagePrimary: "/garments/box-shirt-trousers/flat-lay.png",
    imageHover: "/garments/box-shirt-trousers/three-shirts.jpeg",
  },
  {
    id: "gingham-box-shirt",
    name: "Gingham Box Shirt",
    category: "box-shirt",
    label: "Modern Ready-to-Wear",
    blurb: "Checked cotton, cut and finished for everyday wear.",
    priceNgn: 28000,
    imagePrimary: "/garments/box-shirt-trousers/check-machine.png",
    imageHover: "/garments/box-shirt-trousers/check-portrait.png",
  },
  {
    id: "patterned-box-shirt",
    name: "Patterned Box Shirt",
    category: "box-shirt",
    label: "Modern Ready-to-Wear",
    blurb: "Industrial stitching meets bold pattern.",
    priceNgn: 28000,
    imagePrimary: "/garments/box-shirt-trousers/wavy-machine.png",
    imageHover: "/garments/box-shirt-trousers/wavy-portrait.png",
  },
  {
    id: "plaid-box-shirt",
    name: "Brown Plaid Shirt",
    category: "box-shirt",
    label: "Modern Ready-to-Wear",
    blurb: "Warm plaid tones for studio and street.",
    priceNgn: 28000,
    imagePrimary: "/garments/box-shirt-trousers/plaid-machine.jpeg",
    imageHover: "/garments/box-shirt-trousers/plaid-portrait.png",
  },
  {
    id: "orange-box-shirt",
    name: "Orange Knit Shirt",
    category: "box-shirt",
    label: "Modern Ready-to-Wear",
    blurb: "Knit texture in warm orange — machine to portrait.",
    priceNgn: 30000,
    imagePrimary: "/garments/box-shirt-trousers/orange-machine.jpeg",
    imageHover: "/garments/box-shirt-trousers/orange-portrait.png",
  },
  {
    id: "purple-agbada",
    name: "Purple Embroidered Agbada",
    category: "agbada",
    label: "Native / Ceremony",
    blurb: "Embroidery at the machine — presence when worn.",
    priceNgn: 95000,
    imagePrimary: "/garments/agbada/purple-machine.png",
    imageHover: "/garments/agbada/purple-worn.jpg",
  },
  {
    id: "pink-agbada",
    name: "Pink Embroidered Agbada",
    category: "agbada",
    label: "Native / Ceremony",
    blurb: "Onion-pink and mauve embroidery, finished in Enugu.",
    priceNgn: 95000,
    imagePrimary: "/garments/agbada/pink-machine.png",
    imageHover: "/garments/agbada/pink-worn.jpg",
  },
  {
    id: "white-agbada",
    name: "White Embroidered Agbada",
    category: "agbada",
    label: "Native / Ceremony",
    blurb: "Under the machine to a finished ceremonial set.",
    priceNgn: 98000,
    imagePrimary: "/garments/agbada/white-machine.png",
    imageHover: "/garments/agbada/white-worn.jpg",
  },
  {
    id: "yellow-agbada",
    name: "Yellow Embroidered Agbada",
    category: "agbada",
    label: "Native / Ceremony",
    blurb: "Warm yellow embroidery from stitch to worn.",
    priceNgn: 95000,
    imagePrimary: "/garments/agbada/yellow-machine.png",
    imageHover: "/garments/agbada/yellow-worn.jpg",
  },
  {
    id: "brown-agbada",
    name: "Brown Embroidered Agbada",
    category: "agbada",
    label: "Native / Ceremony",
    blurb: "Deep brown tones, ceremonial cut.",
    priceNgn: 95000,
    imagePrimary: "/garments/agbada/brown-machine.png",
    imageHover: "/garments/agbada/brown-worn.jpg",
  },
  {
    id: "ashoke-cap",
    name: "Ashoke Cap",
    category: "asoke-cap",
    label: "Accessories",
    blurb: "Traditional cap finishing for complete looks.",
    priceNgn: 12000,
    imagePrimary: "/garments/asoke-caps/ashoke-cap.jpeg",
    imageHover: "/garments/asoke-caps/cap-image.jpeg",
  },
  {
    id: "team-polo",
    name: "SISE Team Polo",
    category: "team",
    label: "Bulk / Team",
    blurb: "Brand polos for teams and studios — made in bulk.",
    priceNgn: 18000,
    imagePrimary: "/garments/team-workshirt/black-polo.png",
    imageHover: "/garments/team-workshirt/brand-polo-worn.png",
  },
];

export const homeFeatured = garments
  .filter((g) => g.featuredOnHome)
  .sort((a, b) => (a.homeOrder ?? 99) - (b.homeOrder ?? 99));

export const lookbookFilters: { id: LookbookFilter; label: string }[] = [
  { id: "all", label: "All looks" },
  { id: "ankara", label: "Ankara" },
  { id: "native", label: "Native" },
  { id: "bulk", label: "Bulk" },
];

export function filterGarments(
  list: Garment[],
  filter: LookbookFilter,
): Garment[] {
  if (filter === "all") return list;
  if (filter === "ankara") return list.filter((g) => g.category === "ankara");
  if (filter === "native")
    return list.filter(
      (g) =>
        g.category === "senator" ||
        g.category === "agbada" ||
        g.category === "asoke-cap",
    );
  // bulk
  return list.filter(
    (g) => g.category === "box-shirt" || g.category === "team",
  );
}

export function getGarment(id: string) {
  return garments.find((g) => g.id === id);
}
