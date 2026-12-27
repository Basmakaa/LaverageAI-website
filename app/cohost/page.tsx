import type { Metadata } from "next";

import { TallyForm } from "@/components/sections/TallyForm";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

import { about, benefits, details, detailsTitle, hero, longTerm, tallyFormId } from "./content";

const pagePath = "/cohost";
const title = "Co-host a free AI workshop";
const description =
  "Host a free, hands-on AI workshop for small and medium business owners with LaverageAI, help out during a session, or introduce us to someone technical who can.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pagePath },
  openGraph: {
    type: "website",
    url: pagePath,
    title: `${title} | ${site.name}`,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
    images: ["/og.png"],
  },
};

function InfoList({ title, items }: { title: string; items: { title: string; text: string }[] }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{title}</h2>
      <dl className="mt-6 grid gap-6">
        {items.map((item) => (
          <div key={item.title} className="border-t border-line pt-6">
            <dt className="text-lg font-semibold tracking-[-0.03em]">{item.title}</dt>
            <dd className="mt-2 max-w-xl text-base leading-relaxed text-muted">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function CohostPage() {
  return (
    <div className="pt-28 pb-section-sm sm:pt-36 sm:pb-section">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
        <div className="hero-copy">
          <p className="text-xs font-semibold tracking-[0.16em] text-faint uppercase">
            {hero.eyebrow}
          </p>
          <h1 className="mt-5 text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
            {hero.title} <span className="text-white/45">{hero.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.text}</p>

          <ButtonLink href="#form" className="mt-8 w-full sm:w-max lg:hidden">
            {hero.cta}
          </ButtonLink>

          <InfoList title={benefits.title} items={benefits.items} />
          <div className="mt-6 rounded-[1.15rem] border border-line bg-card p-6">
            <h3 className="text-lg font-semibold tracking-[-0.03em]">{longTerm.title}</h3>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">{longTerm.text}</p>
            <ul className="mt-3 grid max-w-xl list-disc gap-2 pl-5 text-base leading-relaxed text-muted">
              {longTerm.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <InfoList title={detailsTitle} items={details} />

          <p className="mt-8 max-w-xl text-sm leading-relaxed text-faint">{about}</p>
        </div>

        <section id="form" aria-label={hero.cta} className="scroll-mt-24">
          <h2 className="mb-6 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            {hero.cta}
          </h2>
          <TallyForm formId={tallyFormId} title="Workshop co-hosting form" />
        </section>
      </div>
    </div>
  );
}
