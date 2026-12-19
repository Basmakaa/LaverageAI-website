import type { Metadata, Viewport } from "next";
import Image from "next/image";

import { GalleryCarousel } from "@/components/ui/GalleryCarousel";
import { workshopPhotos, workshops } from "@/lib/content";
import { site } from "@/lib/site";

import { addOn, contact, contrasts, hero, packages, security, steps } from "./content";

export const metadata: Metadata = {
  title: { absolute: "Corporate Workshops" },
  description: "Private corporate workshop packages.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      nosnippet: true,
      noarchive: true,
    },
  },
  openGraph: {
    title: "Corporate Workshops",
    description: "Private corporate workshop packages.",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "Corporate Workshops",
    description: "Private corporate workshop packages.",
    images: [],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

function Check({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      className={`mt-0.5 size-[18px] shrink-0 ${className || (light ? "text-fg" : "text-ink")}`}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3.5 9.2 7.2 12.8 14.5 5.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Cross() {
  return (
    <svg
      viewBox="0 0 18 18"
      className="mt-0.5 size-[18px] shrink-0 text-red-500"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4.5 4.5 13.5 13.5M13.5 4.5 4.5 13.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function CorporateWorkshopsPage() {
  return (
    <div className="pt-28 pb-section-sm sm:pt-32">
      <div className="shell">
        <section className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-faint uppercase">
            {hero.eyebrow}
          </p>
          <h1 className="mt-5 text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">{hero.text}</p>
        </section>

        <section className="mx-auto mt-12 max-w-3xl sm:mt-14" aria-label="What these workshops are not">
          <table className="w-full border-collapse text-left">
            <tbody>
              {contrasts.map((item) => (
                <tr key={item.against} className="border-t border-line first:border-t-0">
                  <td className="w-1/2 py-5 pr-4 align-top sm:py-6 sm:pr-8">
                    <div className="flex items-start gap-3">
                      <Cross />
                      <p className="text-sm leading-relaxed font-medium tracking-[-0.02em] text-fg sm:text-base">
                        {item.against}
                      </p>
                    </div>
                  </td>
                  <td className="w-1/2 border-l border-line py-5 pl-4 align-top sm:py-6 sm:pl-8">
                    <div className="flex items-start gap-3">
                      <Check className="text-emerald-400" />
                      <p className="text-sm leading-relaxed text-muted sm:text-base">{item.instead}</p>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-16" aria-label="Packages">
          <div className="grid items-stretch gap-4 lg:grid-cols-3">
            {packages.map((item) => {
              const body = (
                <>
                  <p
                    className={`text-xs font-semibold tracking-[0.14em] uppercase ${
                      item.featured ? "text-ink/45" : "text-faint"
                    }`}
                  >
                    {item.label}
                  </p>
                  <h2 className="mt-4 text-2xl leading-tight font-semibold tracking-[-0.03em]">
                    {item.title}
                  </h2>
                  <p className="mt-6 text-5xl leading-none font-semibold tracking-[-0.04em]">
                    {item.price}
                  </p>
                  <p className={`mt-2 text-sm ${item.featured ? "text-ink/55" : "text-faint"}`}>
                    {item.cadence}
                  </p>
                  <p
                    className={`mt-5 text-sm leading-relaxed ${
                      item.featured ? "text-ink/70" : "text-muted"
                    }`}
                  >
                    {item.summary}
                  </p>
                  <ul className="mt-6 flex flex-1 flex-col gap-3">
                    {item.items.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <Check light={!item.featured} />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-sm px-5 text-sm font-medium transition duration-300 ${
                      item.featured
                        ? "bg-ink text-fg hover:bg-ink/80"
                        : "border border-line-strong text-fg hover:border-fg hover:bg-white/[0.06]"
                    }`}
                  >
                    {item.cta}
                  </a>
                </>
              );

              if (item.featured) {
                return (
                  <article
                    key={item.id}
                    className="flex flex-col rounded-[1.15rem] bg-fg p-7 text-ink sm:p-8"
                  >
                    {body}
                  </article>
                );
              }

              return (
                <article key={item.id} className="pathway-card">
                  <div className="pathway-card-inner">{body}</div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-6" aria-label="Follow-up sessions">
          <article className="flex flex-col justify-between gap-8 rounded-[1.15rem] border border-line bg-card px-7 py-8 sm:flex-row sm:items-center sm:px-8">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold tracking-[-0.03em]">{addOn.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{addOn.text}</p>
            </div>
            <p className="shrink-0 text-5xl leading-none font-semibold tracking-[-0.04em]">
              {addOn.price}
              <span className="mt-2 block text-sm font-normal tracking-normal text-faint">
                {addOn.cadence}
              </span>
            </p>
          </article>
          <p className="mt-4 text-sm text-faint">{addOn.note}</p>
        </section>

        <section className="mt-24" aria-label="Examples of workshops delivered">
          <p className="text-xs font-semibold tracking-[0.16em] text-faint uppercase">
            Example of workshops delivered
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl leading-[1.1] font-semibold tracking-[-0.04em] sm:text-5xl">
            Built for teams who are <span className="text-white/45">new to AI.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Every session starts from the work your team already does. These are examples of teams
            we have already helped.
          </p>

          <div className="mt-12">
            {workshops.map((workshop) => (
              <article
                key={workshop.title}
                className="group grid gap-8 border-t border-line py-12 transition-colors duration-300 hover:border-white/25 md:grid-cols-[auto_minmax(0,1fr)] md:items-start md:gap-12"
              >
                <div
                  className="flex size-[4.5rem] shrink-0 items-center justify-center overflow-hidden border border-line transition duration-500 group-hover:border-white/30 sm:size-24"
                  style={{
                    padding: workshop.logoBox?.padding ?? "12px",
                    background: workshop.logoBox?.background ?? "rgba(255,255,255,0.96)",
                  }}
                >
                  <Image
                    src={workshop.logo}
                    alt={workshop.logoAlt}
                    width={workshop.logo.includes("einc") ? 256 : 844}
                    height={workshop.logo.includes("einc") ? 256 : 770}
                    quality={100}
                    unoptimized
                    className={
                      workshop.logoBox?.fit === "cover"
                        ? "h-full w-full object-cover"
                        : "h-auto w-auto max-h-full max-w-full object-contain"
                    }
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-faint uppercase">
                    {workshop.audience}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-balance sm:text-3xl">
                    {workshop.title}
                  </h3>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
                    {workshop.description}
                  </p>
                  <p className="mt-6 text-sm text-faint">{workshop.topics.join(" / ")}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 border-t border-line pt-16">
            <p className="text-xs font-semibold tracking-[0.16em] text-faint uppercase">
              From the room
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
              Real workshops, real teams
            </h3>
            <GalleryCarousel photos={workshopPhotos} />
          </div>
        </section>

        <section className="mt-24">
          <h2 className="max-w-2xl text-3xl leading-[1.1] font-semibold tracking-[-0.04em] sm:text-5xl">
            {security.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{security.intro}</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {security.cards.map((card) => (
              <article key={card.title} className="rounded-[1.15rem] border border-line bg-card p-6">
                <h3 className="text-lg font-semibold tracking-[-0.03em]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-faint">{security.note}</p>
        </section>

        <section className="mt-24">
          <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.04em] sm:text-5xl">
            {steps.title}
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.items.map((step) => (
              <li
                key={step.title}
                className="rounded-[1.15rem] border border-line border-t-[3px] border-t-fg bg-card p-6"
              >
                <h3 className="text-lg font-semibold tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="scroll-mt-28 mt-24">
          <div className="rounded-[1.15rem] bg-fg px-7 py-14 text-center text-ink sm:px-12">
            <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.04em] sm:text-5xl">
              {contact.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/70">{contact.text}</p>
            <p className="mt-6 text-base font-medium">
              <a
                href={`mailto:${contact.line}`}
                className="underline decoration-ink/30 underline-offset-4"
              >
                {contact.line}
              </a>
            </p>
            <a
              href={site.calendar}
              className="mt-8 inline-flex min-h-11 items-center justify-center rounded-sm bg-ink px-6 text-sm font-medium text-fg transition duration-300 hover:bg-ink/80"
            >
              Book a free discovery call
            </a>
          </div>
          <p className="mt-4 text-center text-sm text-faint">{contact.disclaimer}</p>
        </section>
      </div>
    </div>
  );
}
