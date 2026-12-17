import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "SISE — Stitch in Space Enugu",
    template: "%s | SISE",
  },
  description:
    "African fashion and custom sewing from Enugu, Nigeria. Bulk and bespoke garments by Stitch in Space Enugu.",
  metadataBase: new URL("https://siseafrica.com"),

  icons: {
  icon: "/favicon.png",
  apple: "/favicon.png",
},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-sise-cream font-sans text-sise-black">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
