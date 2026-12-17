import type { Metadata } from "next";
import Link from "next/link";
import { MotionPage } from "@/components/MotionPage";
import { container, italic, label, pageTitle, primary } from "../../shared";
import { ContactIntro, WhatsAppLink } from "../ContactSections";
import { FaqBrowser } from "../Faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers about ordering from Stitch in Space Enugu, taking measurements, custom tailoring, bulk orders, pricing and delivery.",
};

export default function FaqPage() {
  return (
    <MotionPage>
      <section className={`${container} pb-14 md:pb-16`}>
        <ContactIntro eyebrow="Frequently Asked Questions" title="You ask." emphasis="We answer.">
          Everything you need to know about our clothing, custom tailoring, measurements, orders and delivery.
        </ContactIntro>
        <FaqBrowser />
      </section>

      <section className="relative isolate overflow-hidden bg-sise-black py-12 text-center text-sise-cream md:py-14">
        <span
          data-watermark
          aria-hidden="true"
          className="absolute inset-0 -z-10 flex items-center justify-center text-[min(42vw,27rem)] leading-none font-bold text-white/[0.055]"
        >
          SISE
        </span>
        <div data-sequence className={container}>
          <p className={`${label} font-medium`}>We’re here to help</p>
          <h2 className={`${pageTitle} mt-5`}>
            Still have<br />
            <em className={italic.className}>questions?</em>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-balance md:text-lg md:leading-relaxed">
            Our team is always happy to help you with your order, measurements
            or ideas for your next outfit.
          </p>
          <div data-reveal="actions" className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className={`${primary} text-sise-black hover:border-white md:text-base`}>
              Contact us <span aria-hidden="true">↗</span>
            </Link>
            <WhatsAppLink>Chat on WhatsApp</WhatsAppLink>
          </div>
        </div>
      </section>
    </MotionPage>
  );
}
