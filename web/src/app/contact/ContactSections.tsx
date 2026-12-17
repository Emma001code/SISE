import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { site } from "@/content/site";
import { italic, label, pageTitle } from "../shared";

type IntroProps = {
  eyebrow: string;
  title: string;
  emphasis: string;
  children: string;
};

export function ContactIntro({ eyebrow, title, emphasis, children }: IntroProps) {
  return (
    <div data-sequence className="pt-10 text-center md:pt-12">
      <p className={`${label} font-medium`}>{eyebrow}</p>
      <h1 className={`${pageTitle} mt-4 text-balance`}>
        {title}<br />
        <em className={italic.className}>{emphasis}</em>
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-balance text-sise-muted md:text-lg md:leading-relaxed">
        {children}
      </p>
    </div>
  );
}

export function WhatsAppLink({ children }: { children: string }) {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-sise-black transition-colors hover:bg-[#20c25e] md:text-base"
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}
