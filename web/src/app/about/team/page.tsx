import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MotionPage } from "@/components/MotionPage";
import "./team.css";
import {
  AboutCallToAction,
  container,
  heading,
  italic,
  label,
  pageTitle,
  primary,
  teamPhoto,
} from "../../shared";

export const metadata: Metadata = {
  title: "Meet the Team",
  description:
    "Meet Clinton, Emmanuel and Faith, the team behind the design, production and custom tailoring at Stitch in Space Enugu.",
};

const members = [
  {
    name: "Clinton",
    role: "Design & Creative Direction",
    bio: "Clinton starts with a sketch, exploring how a bold print or a quieter silhouette can bring out someone’s personality.",
    photo: "/clinton.png",
    crop: "object-center",
    sizes: "(min-width: 1280px) 379px, (min-width: 768px) 30vw, (min-width: 424px) 384px, calc(100vw - 40px)",
  },
  {
    name: "Emmanuel",
    role: "Chief Operator & Production",
    bio: "Emma brings the pieces together, from finding the right fabric to making sure each garment is ready for its final fitting and also oversees the fitness and seamless operation of the machines in the studio.",
    photo: "/Emma pics.jpeg",
    crop: "object-top origin-[61%_30.6%] scale-[1.745]",
  },
  {
    name: "Faith",
    role: "Custom Tailoring",
    bio: "Faith loves the moment a fitting feels right, when a small adjustment gives someone room to move with ease.",
    photo: "/Nazzy sise pics.jpeg",
    crop: "object-center",
  },
];

function TeamProfiles() {
  return (
    <section className={`${container} pt-10 pb-12 md:pt-12 md:pb-16`}>
      <div data-sequence className="text-center">
        <p className={`${label} font-medium`}>Meet the Team</p>
        <h1 className={`${pageTitle} mt-4`}>
          Three people.<br />
          <em className={italic.className}>One shared passion.</em>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-sise-muted md:text-lg md:leading-relaxed">
          Meet the creative minds and skilled hands behind Stitch in Space Enugu.
          Together, we bring individuality, craftsmanship and African fashion to life.
        </p>
      </div>

      <ol className="mx-auto mt-9 grid max-w-sm gap-y-10 md:mt-12 md:max-w-none md:grid-cols-3 md:gap-x-5 md:gap-y-0 lg:gap-x-6">
        {members.map(({ name, role, bio, photo, crop, sizes }, index) => (
          <li key={name} data-sequence="profile" className="team-card md:row-span-4 md:grid md:grid-rows-subgrid">
            <div data-reveal="rise" className="team-portrait relative aspect-[4/5] overflow-hidden">
              <Image
                src={photo}
                alt={`Portrait of ${name}`}
                fill
                sizes={sizes}
                unoptimized={!sizes}
                loading={index === 0 ? "eager" : "lazy"}
                className={`object-cover ${crop}`}
              />
            </div>
            <div data-reveal="name" className="mt-4 flex items-center justify-between">
              <h2 className="font-display text-4xl leading-tight font-medium tracking-tight lg:text-[2.625rem]">
                {name}
              </h2>
              <span aria-hidden="true" className={`${italic.className} text-xl text-sise-orange`}>
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed font-medium tracking-[0.15em] text-sise-orange uppercase">
              {role}
            </p>
            <p className="mt-2 text-pretty text-sise-muted">{bio}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="relative isolate overflow-hidden bg-sise-black py-12 text-center text-sise-cream md:py-14">
      <span
        data-watermark
        aria-hidden="true"
        className="absolute inset-0 -z-10 flex items-center justify-center text-[min(42vw,25rem)] leading-none font-bold text-white/[0.055]"
      >
        SISE
      </span>
      <div data-sequence className={container}>
        <h2 className={`${label} font-medium`}>Our Shared Philosophy</h2>
        <blockquote className={`${heading} mt-5`}>
          “Different talents. One vision.<br />
          <em className={italic.className}>A commitment to every stitch.”</em>
        </blockquote>
        <div data-reveal="rule" aria-hidden="true" className="mx-auto my-6 h-0.5 w-12 bg-sise-orange" />
        <p className="mx-auto max-w-2xl text-pretty md:text-lg md:leading-relaxed">
          Our strength lies in how we work together. From the first conversation
          to the final finishing touch, every member of our team brings something
          unique to the process.
        </p>
      </div>
    </section>
  );
}

function BetterTogether() {
  return (
    <section className={`${container} mt-14 grid items-center gap-8 md:mt-16 md:grid-cols-2 md:gap-12 lg:gap-16`}>
      <div data-reveal="across" className="relative aspect-[7/6]">
        <Image
          src={teamPhoto}
          alt="The SISE team gathered at the studio table in Enugu"
          fill
          sizes="(min-width: 1280px) 560px, (min-width: 768px) 44vw, 92vw"
          className="object-cover"
        />
      </div>
      <div data-sequence className="max-w-lg">
        <p className={`${label} font-medium`}>Better Together</p>
        <h2 className={`${heading} mt-5`}>
          More than a team.<br />
          <em className={italic.className}>A creative family.</em>
        </h2>
        <p className="mt-5 text-sise-muted lg:text-lg lg:leading-relaxed">
          At SISE, we share ideas, challenge one another and celebrate the beauty
          of creating together. Our shared love for fashion connects us, and our
          commitment to our customers gives our work purpose.
        </p>
        <Link href="/about" className={`${primary} mt-6 md:mt-8`}>
          Discover our story <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}

export default function TeamPage() {
  return (
    <MotionPage className="text-base leading-relaxed">
      <TeamProfiles />
      <Philosophy />
      <BetterTogether />
      <AboutCallToAction title="Let’s bring your" emphasis="vision to life.">
        From individual pieces to clothing for an entire team, we would love to
        create something special with you.
      </AboutCallToAction>
    </MotionPage>
  );
}
