export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

const contactLinks = [
  { label: "FAQ", href: "/contact/faq" },
  { label: "Contact Us", href: "/contact" },
];

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Catalog", href: "/catalog" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about" },
      { label: "Meet the Team", href: "/about/team" },
    ],
  },
  { label: "Contact", href: "/contact", children: contactLinks },
];

export const footerNav = {
  shop: [
    { label: "Lookbook", href: "/lookbook" },
    { label: "Catalog", href: "/catalog" },
  ],
  help: [
    { label: "Size guide", href: "/contact/faq#measurements" },
    ...contactLinks,
  ],
  sise: [
    { label: "Our Story", href: "/about" },
    { label: "Meet the Team", href: "/about/team" },
  ],
} as const;
