import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/content/nav";
import { site } from "@/content/site";
import { MotionPage } from "./MotionPage";

function whatsappHref() {
  return `https://wa.me/${site.whatsapp}`;
}

export function Footer() {
  return (
    <MotionPage as="footer" className="bg-sise-cream px-4 pt-8 pb-4 md:px-6 md:pt-12 md:pb-6 lg:px-10 lg:pb-10">
      {/* Keep the legal links above the collapsed cart without extending the cream margin. */}
      <div className="relative overflow-hidden rounded-[28px] bg-sise-black pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-sise-white md:rounded-[40px]">
        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 lg:px-12">
          {/* Dividing line under the curved top — separates studio band from footer content */}
          <div className="border-b border-white/15 pt-8 md:pt-10" />

          {/* Row 1 — Logo | Letters | Email */}
          <div data-sequence className="grid gap-8 border-b border-white/15 py-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)_minmax(0,1fr)] md:items-end md:gap-10 md:py-12 lg:gap-14">
            <Link href="/" className="inline-block w-fit shrink-0">
              <Image
                src={site.logoFooter}
                alt={`${site.name} — ${site.fullName}`}
                width={200}
                height={64}
                className="h-16 w-auto md:h-20"
              />
            </Link>

            <div>
              <h2 className="font-display text-2xl font-semibold leading-tight text-white md:text-3xl lg:text-[2rem]">
                Letters from the atelier
              </h2>
              <p className="mt-1.5 text-sm text-white/50">
                New designs and notes from our Enugu studio.
              </p>
            </div>

            <form
              className="flex w-full max-w-sm items-stretch border border-white/25 md:ml-auto md:max-w-none"
              action={`mailto:${site.email}`}
              method="get"
            >
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                name="body"
                type="email"
                required
                placeholder="Email address"
                className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-sise-orange px-3.5 text-sise-black transition hover:bg-white hover:text-sise-black"
                aria-label="Subscribe"
              >
                →
              </button>
            </form>
          </div>

          {/* Row 2 — five columns */}
          <div data-sequence className="grid grid-cols-2 gap-x-8 gap-y-9 border-b border-white/15 py-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6 lg:py-12">
            <FooterColumn title="Shop" links={footerNav.shop} />
            <FooterColumn title="Help" links={footerNav.help} />
            <FooterColumn title="SISE" links={footerNav.sise} />
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-sise-orange">
                Follow
              </p>
              <ul className="mt-3.5 space-y-2">
                {site.instagram && (
                  <li>
                    <a
                      href={site.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/60 transition hover:text-sise-orange"
                    >
                      Instagram
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 transition hover:text-sise-orange"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] uppercase tracking-[0.22em] text-sise-orange">
                Get in touch
              </p>
              <ul className="mt-3.5 space-y-2 text-sm text-white/60">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="transition hover:text-sise-orange"
                  >
                    {site.email}
                  </a>
                </li>
                {site.phones.map((phone) => (
                  <li key={phone}>
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-sise-orange">
                      {phone}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-sise-orange">
                    {site.address}
                  </a>
                </li>
                <li>{site.hours}</li>
              </ul>
            </div>
          </div>

          {/* Row 3 — watermark */}
          <div className="flex items-center justify-center py-10 md:py-14">
            <p
              aria-hidden
              data-reveal="wordmark"
              className="select-none bg-linear-to-b from-white/[0.27] from-15% to-white/[0.05] to-85% bg-clip-text text-center font-sans text-[clamp(2.75rem,14vw,8.5rem)] font-bold leading-none tracking-tight text-transparent"
            >
              SISE ENUGU
            </p>
          </div>

          {/* Row 4 — legal */}
          <div className="relative flex flex-col items-center gap-3 border-t border-white/15 py-6 text-[11px] text-white/40 md:block md:py-7">
            <p className="text-center md:absolute md:inset-x-0 md:top-1/2 md:-translate-y-1/2">
              © All Right Reserved 2025 | Stitch in Space Enugu State Nigeria
            </p>
            <div className="flex gap-5 md:relative md:z-10 md:ml-auto md:w-fit">
              <span>© SISE</span>
              <Link href="/contact" className="hover:text-white">
                Privacy
              </Link>
              <Link href="/contact" className="hover:text-white">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MotionPage>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.22em] text-sise-orange">
        {title}
      </p>
      <ul className="mt-3.5 space-y-2">
        {links.map(({ href, label }) => {
          // Native fragment links fire hashchange even on the current page.
          const FooterLink = href.includes("#") ? "a" : Link;
          return (
            <li key={href}>
              <FooterLink href={href} className="text-sm text-white/60 transition hover:text-sise-orange">
                {label}
              </FooterLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
