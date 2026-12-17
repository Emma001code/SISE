import { Cormorant_Garamond } from "next/font/google";
import Link from "next/link";

export const italic = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "500",
  style: "italic",
});

export const teamPhoto = "/team grp pics.png";
export const container = "mx-auto w-full max-w-7xl px-5 md:px-10 lg:px-12";
export const label = "text-xs tracking-[0.25em] text-sise-orange uppercase";
export const pageTitle =
  "font-display text-4xl leading-[1.05] font-semibold tracking-tight md:text-5xl lg:text-6xl";
export const heading =
  "font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance md:text-4xl lg:text-5xl";

const button =
  "inline-flex items-center justify-center gap-1.5 rounded-full border px-5 py-3 text-sm font-medium transition-colors hover:border-sise-black hover:bg-sise-black hover:text-white";
export const primary = `${button} border-sise-orange bg-sise-orange`;
export const outline = `${button} border-sise-black`;

type AboutCallToActionProps = {
  title: string;
  emphasis: string;
  children: string;
};

export function AboutCallToAction({ title, emphasis, children }: AboutCallToActionProps) {
  return (
    <section data-sequence className={`${container} mt-14 pb-6 text-center md:mt-20 md:pb-8`}>
      <h2 className={`${heading} border-t border-sise-black/15 pt-12 md:pt-16`}>
        {title}<br />
        <em className={italic.className}>{emphasis}</em>
      </h2>
      <p className="mx-auto mt-4 max-w-md text-sise-muted">{children}</p>
      <div data-reveal="actions" className="mt-6 flex flex-wrap justify-center gap-3 md:mt-8">
        <Link href="/catalog" className={primary}>
          Explore our catalog <span aria-hidden="true">↗</span>
        </Link>
        <Link href="/contact" className={outline}>
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
