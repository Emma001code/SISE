const address = "Thinkers Corner, Abakpa | 400103, Enugu";
const phones = ["+234 813 824 8431", "+234 704 437 5968"] as const;

export const site = {
  name: "SISE",
  fullName: "Stitch in Space Enugu",
  tagline: "Stitched in Enugu. Worn with pride.",
  domain: "siseafrica.com",
  description:
    "African fashion and custom sewing from Enugu — lookbooks, bulk orders, and made-to-measure pieces.",
  /** Transparent (no-bg) logo used in header / light backgrounds. */
  logo: "/SISE Stitch in Space Logo.png",
  /** Footer logo: orange S + white wordmark/icons on black. */
  logoFooter: "/sise-logo-footer.png",
  phones,
  whatsapp: phones[0].replace(/\D/g, ""),
  email: "hello@siseafrica.com",
  address,
  mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address.replace(" | ", ", ") + ", Nigeria")}`,
  hours: "Monday – Saturday, 9 am – 5 pm",
  instagram: null as string | null,
  location: "Enugu, Nigeria",
} as const;
