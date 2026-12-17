import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { CardReveal } from "@/components/CardReveal";
import { MotionPage } from "@/components/MotionPage";
import { SwapCard } from "@/components/SwapCard";
import { homeFeatured } from "@/content/garments";
import { site } from "@/content/site";

export default function Home() {
  return (
    <MotionPage className="flex flex-1 flex-col">
      {/* Hero — Figma Desktop / Home */}
      <section data-home-hero className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 md:grid-cols-2 md:items-center md:gap-12 md:px-10 md:py-16 lg:gap-16 lg:px-12">
        <div className="flex flex-col items-start">
          <Image
            src={site.logo}
            alt={`${site.name} — ${site.fullName}`}
            width={480}
            height={160}
            priority
            className="h-32 w-auto md:h-40"
          />
          <h1 className="mt-8 max-w-md font-display text-4xl font-semibold leading-[1.1] tracking-tight text-sise-black md:text-5xl lg:text-[3.25rem]">
            <span className="block">Cut in Enugu.</span>{" "}
            <span className="block">Made to be worn.</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-sise-muted md:text-lg">
            African fashion, custom tailoring and bulk sewing from our Enugu
            studio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/catalog"
              className="inline-flex items-center bg-sise-orange px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-sise-black hover:text-white"
            >
              Shop designs ↗
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center border border-sise-black bg-transparent px-5 py-3 text-sm font-medium text-sise-black transition-colors hover:border-sise-black hover:bg-sise-black hover:text-white"
            >
              Order bulk
            </Link>
          </div>
        </div>

        <div data-reveal="rise" className="relative aspect-[4/5] w-full overflow-hidden bg-sise-black sm:aspect-[5/6]">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="/garments/team-workshirt/home-image.png"
            aria-label="SISE garment from the Enugu studio"
          >
            <source
              src="https://res.cloudinary.com/vo36v8bu/video/upload/f_mp4,q_auto/1123.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </section>

      {/* Featured looks */}
      <section className="mx-auto w-full max-w-7xl px-5 py-16 md:px-10 md:py-20 lg:px-12">
        <h2 data-reveal="split" className="font-display text-4xl font-semibold tracking-tight text-sise-black md:text-5xl">
          Featured looks
        </h2>
        <CardReveal className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {homeFeatured.map((g) => (
            <SwapCard
              key={g.id}
              href={`/lookbook/${g.id}`}
              name={g.name}
              label={g.label}
              imagePrimary={g.imagePrimary}
              imageHover={g.imageHover}
              imageFit={
                g.id === "box-shirt-packaging" ? "contain" : "cover"
              }
              hint={
                g.id === "box-shirt-packaging"
                  ? "Flat lay — hover for shirts"
                  : "In the atelier — hover to see it worn"
              }
            />
          ))}
        </CardReveal>
        <div data-reveal className="mt-12 flex justify-center">
          <Link
            href="/lookbook"
            className="inline-flex items-center border border-sise-black/20 px-6 py-3 text-sm text-sise-black transition hover:border-sise-orange hover:text-sise-orange"
          >
            Explore the lookbook ↗
          </Link>
        </div>
      </section>

      {/* Who we are — Opecson-inspired */}
      <section className="border-t border-sise-black/8 bg-sise-cream px-5 py-16 md:px-10 md:py-24 lg:px-12">
        <div className="mx-auto grid w-full max-w-7xl gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16">
          <div data-sequence>
            <p className="text-xs uppercase tracking-[0.25em] text-sise-orange">
              Who we are
            </p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight text-sise-black md:text-4xl lg:text-5xl">
              Turning cloth into clothes people remember.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-sise-muted md:text-lg">
              {site.name} is an Enugu fashion house, African prints, native
              wear, and ready-to-wear cut for real bodies and real occasions. We
              sew for individuals, celebrations, teams and brands, from a single
              fitting to bulk production.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center text-sm font-medium text-sise-black underline decoration-sise-orange decoration-2 underline-offset-4 transition-colors hover:text-sise-orange"
            >
              Our story ↗
            </Link>
          </div>

          <div className="flex flex-col items-start md:items-end md:text-right">
            <p className="font-display text-7xl font-semibold leading-none tracking-tight text-sise-black md:text-8xl lg:text-9xl">
              <CountUp to={50} suffix=" +" />
            </p>
            <p className="mt-3 text-sm uppercase tracking-[0.18em] text-sise-muted">
              Clients served and counting
            </p>
          </div>
        </div>
      </section>

      {/* Enugu studio band */}
      <section data-sequence className="bg-sise-black px-5 py-16 text-center text-white md:px-10 md:py-20 lg:px-12">
        <p className="text-xs uppercase tracking-[0.25em] text-sise-orange">
          The Enugu studio
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight md:text-5xl">
          From a single fit to a full team.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/70 md:text-base">
          We sew for individuals, celebrations, teams and brands. Bring a design
          or start with one of ours.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-flex items-center bg-sise-orange px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-sise-black"
        >
          Order bulk ↗
        </Link>
      </section>
    </MotionPage>
  );
}
