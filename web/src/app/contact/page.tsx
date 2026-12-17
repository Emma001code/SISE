import type { Metadata } from "next";
import Image from "next/image";
import { MotionPage } from "@/components/MotionPage";
import Link from "next/link";
import { IconClock, IconMail, IconPhone, IconPin } from "@/components/ContactIcons";
import { site } from "@/content/site";
import { container, heading, italic, label, outline } from "../shared";
import { ContactForm } from "./ContactForm";
import { ContactIntro, WhatsAppLink } from "./ContactSections";
import { QuickAnswers } from "./Faqs";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Stitch in Space Enugu about a custom outfit, a fitting or a team order. Find our atelier, phone numbers and opening hours.",
};

const icon = "size-5 shrink-0 text-sise-orange";
const divider = "mt-14 border-t border-sise-black/15 pt-12 md:mt-16 md:pt-16";

function StudioDetails() {
  const details = [
    {
      title: "Our Studio",
      Icon: IconPin,
      value: <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address}</a>,
    },
    {
      title: "Call Us",
      Icon: IconPhone,
      value: site.phones.map((phone) => (
        <a key={phone} className="block w-fit" href={`tel:${phone.replace(/\s/g, "")}`}>
          {phone}
        </a>
      )),
    },
    {
      title: "Email Us",
      Icon: IconMail,
      value: <a href={`mailto:${site.email}`}>{site.email}</a>,
    },
    { title: "Opening Hours", Icon: IconClock, value: site.hours },
  ];

  return (
    <section data-sequence className="lg:pt-6">
      <p className={`${label} font-medium`}>Get in touch</p>
      <h2 className={`${heading} mt-5`}>
        We’d love to<br />
        <em className={italic.className}>hear from you.</em>
      </h2>
      <dl className="mt-5 divide-y divide-sise-black/15 md:mt-6">
        {details.map(({ title, Icon, value }) => (
          <div key={title} className="relative py-4 pl-10 md:py-5">
            <dt className="font-semibold">
              <Icon className={`${icon} absolute top-1/2 left-0 -translate-y-1/2`} />
              {title}
            </dt>
            <dd className="mt-1 text-sise-muted [&_a]:transition-colors [&_a:hover]:text-sise-black [&_a:hover]:underline">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-5">
        <WhatsAppLink>Chat with us on WhatsApp</WhatsAppLink>
      </div>
      {site.instagram && (
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 hover:text-sise-orange"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          Instagram <span aria-hidden="true">↗</span>
        </a>
      )}
    </section>
  );
}

function Atelier() {
  return (
    <section className={`${divider} grid items-center gap-y-8 md:grid-cols-[50%_1fr] md:gap-x-[6.5%]`}>
      <div data-reveal="across" className="relative aspect-[4/3]">
        <Image
          src="/our beginin section image.jpeg"
          alt="Sewing machines and a dress form in the SISE atelier in Enugu"
          fill
          sizes="(min-width: 1280px) 592px, (min-width: 768px) 46vw, 92vw"
          className="object-cover"
        />
      </div>
      <div data-sequence className="max-w-md">
        <p className={`${label} font-medium`}>Visit the atelier</p>
        <h2 className={`${heading} mt-5`}>
          Come see where<br />
          <em className={italic.className}>it all happens.</em>
        </h2>
        <p className="mt-5 leading-relaxed text-sise-muted md:text-lg">
          Step into our creative space in Enugu and discover the people,
          fabrics and craftsmanship behind every SISE piece.
        </p>
        <p className="mt-5 flex items-center gap-2">
          <IconPin className={icon} />
          {site.address}
        </p>
        <p className="mt-3 text-sise-muted">{site.hours}</p>
        <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${outline} mt-5`}>
          Get directions <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <MotionPage className={`${container} pb-6 md:pb-8`}>
      <ContactIntro eyebrow="Contact Us" title="Let’s create something" emphasis="together.">
        Have an outfit in mind, a special occasion coming up or a team to dress? We’d love to hear from you.
      </ContactIntro>

      <div className="mt-10 grid gap-y-10 md:mt-12 md:grid-cols-[39%_56%] md:justify-between lg:grid-cols-[40%_52%]">
        <StudioDetails />
        <ContactForm />
      </div>
      <Atelier />

      <section className={`${divider} text-center`}>
        <p data-reveal className={`${label} font-medium`}>Quick answers</p>
        <h2 data-reveal="split" className={`${heading} mt-5`}>Before you reach out.</h2>
        <div className="mx-auto mt-8 max-w-[52rem] md:mt-10">
          <QuickAnswers />
        </div>
        <Link className={`${outline} mt-6`} href="/contact/faq">
          View all FAQs <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </MotionPage>
  );
}
