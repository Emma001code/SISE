import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MotionPage } from "@/components/MotionPage";
import { getGarment } from "@/content/garments";
import { StoryValues } from "./StoryValues";
import { StoryVideo } from "./StoryVideo";
import {
  AboutCallToAction,
  container,
  heading,
  italic,
  label,
  outline,
  pageTitle,
  primary,
  teamPhoto,
} from "../shared";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Step inside Stitch in Space Enugu. Discover our beginnings, the people behind our garments and the craft of making African clothing in Enugu.",
};

function StoryHero() {
  return (
    <section className="relative bg-sise-black text-sise-cream">
      <div className="relative mx-auto max-w-7xl md:absolute md:inset-0">
        <div data-story-portrait className="relative aspect-[4/3] max-h-96 overflow-hidden md:ml-auto md:aspect-auto md:h-full md:max-h-none md:w-[56%] xl:mask-r-from-85%">
          <Image
            src={teamPhoto}
            alt="The Stitch in Space Enugu team gathered at the studio table"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1280px) 717px, (min-width: 768px) 56vw, 100vw"
            className="object-cover object-[50%_16%]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-sise-black to-transparent to-35% md:bg-linear-to-r md:via-sise-black/75 md:via-12% md:to-31%" />
        </div>
      </div>
      <div data-sequence className={`${container} relative -mt-5 pb-8 md:mt-0 md:py-12 lg:pt-16`}>
        <p className={label}>Our Story</p>
        <h1 className={`${pageTitle} mt-3`}>
          Rooted in Enugu.<br />
          Stitched with<br />
          <em className={italic.className}>purpose.</em>
        </h1>
        <p className="mt-4 max-w-md md:w-[44%] md:text-lg md:leading-relaxed">
          From the heart of Enugu, we bring African fashion to life through
          thoughtful design, skilled craftsmanship and a deep appreciation for
          individuality.
        </p>
        <a
          href="#beginnings"
          className="group mt-6 inline-flex items-center gap-3 align-top text-[0.65rem] font-medium tracking-[0.16em] uppercase md:mt-8"
        >
          <span className="grid size-9 place-items-center rounded-full border border-white/40 transition-colors group-hover:border-sise-orange group-hover:text-sise-orange">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 5v14m-6-6 6 6 6-6" />
            </svg>
          </span>
          Scroll to discover
        </a>
      </div>
    </section>
  );
}

function Beginnings() {
  return (
    <section
      id="beginnings"
      className={`${container} scroll-mt-[4.25rem] py-12 md:py-16`}
    >
      <p data-reveal className={label}>Our Beginnings</p>
      <h2 data-reveal="split" className={`${heading} mt-3`}>It started with a love for creating.</h2>
      <div className="mt-8 grid items-center gap-8 md:mt-10 md:grid-cols-2 md:gap-12 lg:gap-16">
        <div data-sequence className="relative aspect-[1.1]">
          <div data-reveal="rise" className="relative aspect-square w-[78%]">
            <Image
              src="/our beginin section image.jpeg"
              alt="Sewing machines and a dress form in our Enugu workshop"
              fill
              sizes="(min-width: 1280px) 437px, (min-width: 768px) 35vw, 72vw"
              className="object-cover"
            />
          </div>
          <span aria-hidden="true" className="absolute bottom-[4%] left-0 h-[11.5%] w-0.5 bg-sise-orange" />
          <StoryVideo />
        </div>
        <div data-sequence className="space-y-4 text-sise-muted">
          <p>
            Here in Enugu, our love for making clothes began with a simple
            pleasure. A length of fabric, a few chalk lines, and the first
            glimpse of a shape taking form.
          </p>
          <p>
            At Stitch in Space Enugu, we start by listening. Tell us how you
            want to feel when you walk into the room. That conversation guides
            the cut, the choice of cloth and every last stitch.
          </p>
          <div data-reveal="across" className="relative mt-6 aspect-[1.8] lg:aspect-[2/1]">
            <Image
              src="/below writeup image in our begining section.jpeg"
              alt="A brown shirt and cream trousers on a dress form"
              fill
              sizes="(min-width: 1280px) 560px, (min-width: 768px) 44vw, 92vw"
              className="object-cover object-[50%_38%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const statements = [
  {
    title: "Our Mission",
    text: "To create beautifully crafted African clothing that celebrates individuality, delivers exceptional quality and makes custom fashion accessible.",
  },
  {
    title: "Our Vision",
    text: "To grow into a trusted African fashion house, bringing the creativity and craftsmanship of Enugu to customers across Africa and beyond.",
  },
];

function MissionAndVision() {
  return (
    <section className="relative isolate overflow-hidden bg-sise-black py-10 text-sise-cream md:py-12">
      <span
        data-watermark
        aria-hidden="true"
        className="absolute inset-0 -z-10 flex items-center justify-center text-[min(38vw,20rem)] leading-none font-bold text-white/[0.055]"
      >
        SISE
      </span>
      <div className={`${container} grid divide-y divide-white/15 md:grid-cols-2 md:divide-x md:divide-y-0`}>
        {statements.map(({ title, text }) => (
          <div
            key={title}
            data-sequence
            className="max-md:first:pb-6 max-md:last:pt-6 md:py-3 md:first:pr-10 md:last:pl-10 lg:first:pr-16 lg:last:pl-16"
          >
            <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
              {title}
            </h2>
            <div data-reveal="rule" aria-hidden="true" className="my-4 h-0.5 w-8 bg-sise-orange" />
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const stages = [
  { name: "Design", image: "/01-Design.png", alt: "Sketching a gown beside fabric swatches" },
  { name: "Measurement", image: "/02-Measurement.png", alt: "Measuring the waist of a dress form" },
  { name: "Cutting", image: "/03-Cutting.png", alt: "Cutting patterned fabric with tailor’s shears" },
  { name: "Sewing", image: "/04-Sewing.png", alt: "Machine embroidering gold thread on dark fabric" },
  { name: "Finishing", image: "/05-Finishing.png", alt: "Steam pressing an embroidered garment" },
];

function Atelier() {
  return (
    <section className={`${container} mt-16 text-center md:mt-20`}>
      <p data-reveal className={label}>Inside the Atelier</p>
      <h2 data-reveal="split" className={`${heading} mt-3`}>
        Where creativity meets<br />
        <em className={italic.className}>craftsmanship.</em>
      </h2>
      <ol
        data-sequence="atelier"
        aria-label="Our process"
        tabIndex={0}
        className="mt-8 grid snap-x snap-mandatory auto-cols-[52%] grid-flow-col gap-2 overflow-x-auto pb-2 focus-visible:outline-sise-orange sm:auto-cols-[36%] md:mt-10 md:grid-cols-5 md:overflow-visible"
      >
        {stages.map(({ name, image, alt }) => (
          <li key={name} className="snap-start">
            <div className="relative aspect-[4/5]">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(min-width: 1280px) 231px, (min-width: 768px) 18vw, (min-width: 640px) 34vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-2 font-display text-lg leading-tight font-medium lg:text-xl">
              {name}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const collections = [
  { title: "Native & Occasion Wear", garment: getGarment("yellow-agbada") },
  { title: "Contemporary Fashion", garment: getGarment("ankara-set-2") },
  { title: "Bulk & Corporate Wear", garment: getGarment("team-polo") },
];

function Collections() {
  return (
    <section className={`${container} mt-14 md:mt-20`}>
      <div data-sequence className="flex flex-wrap items-center justify-between gap-5">
        <h2 className={heading}>Our collections</h2>
        <Link href="/lookbook" className={outline}>
          Explore our lookbook <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <ul data-sequence className="mt-8 grid gap-6 sm:grid-cols-3 md:mt-10 lg:gap-10">
        {collections.map(({ title, garment }) => garment && (
          <li key={garment.id}>
            <Link href={`/lookbook/${garment.id}`} className="group block">
              <div className="relative aspect-square overflow-hidden sm:aspect-[9/10]">
                <Image
                  src={garment.imageHover}
                  alt={garment.name}
                  fill
                  sizes="(min-width: 1280px) 368px, (min-width: 640px) 30vw, 92vw"
                  className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 font-display text-xl leading-tight font-medium lg:text-2xl">
                {title}
              </h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function People() {
  return (
    <section className={`${container} mt-14 grid items-center gap-8 md:mt-20 md:grid-cols-2 md:gap-12 lg:gap-16`}>
      <div data-reveal="across" className="relative aspect-[5/4]">
        <Image
          src={teamPhoto}
          alt="Three members of the SISE team in the atelier"
          fill
          sizes="(min-width: 1280px) 560px, (min-width: 768px) 44vw, 92vw"
          className="object-cover object-[50%_28%]"
        />
      </div>
      <div data-sequence className="max-w-lg">
        <p className={label}>Our People</p>
        <h2 className={`${heading} mt-3`}>
          The hands behind<br />
          <em className={italic.className}>every stitch.</em>
        </h2>
        <p className="mt-4 text-sise-muted">
          Behind every finished piece is a team of creative minds and skilled
          hands working together to bring your ideas to life.
        </p>
        <Link href="/about/team" className={`${primary} mt-6 md:mt-8`}>
          Meet the team <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <MotionPage className="text-base leading-relaxed">
      <StoryHero />
      <Beginnings />
      <MissionAndVision />
      <section className={`${container} mt-12 md:mt-16`}>
        <p data-reveal className={label}>What Makes Us Different</p>
        <h2 data-reveal="split" className={`${heading} mt-3 mb-8 md:mb-10`}>
          More than just stitches.
        </h2>
        <StoryValues />
      </section>
      <Atelier />
      <Collections />
      <People />
      <AboutCallToAction title="Let’s create something" emphasis="uniquely yours.">
        Whether it’s a single outfit, a special occasion or an entire team,
        we’re ready to bring your vision to life.
      </AboutCallToAction>
    </MotionPage>
  );
}
