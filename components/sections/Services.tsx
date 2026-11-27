import type { ReactNode } from "react";

import { SectionHeading } from "@/components/ui/SectionHeading";

const pathways = [
  {
    title: "AI Strategy",
    description:
      "We map how your team works today, then rank where AI will save the most time, with the least disruption.",
    href: "/#process",
    label: "See the process",
    icon: <StrategyIcon />,
  },
  {
    title: "Corporate Workshop",
    description:
      "Empower your team with practical AI skills for immediate business impact.",
    href: "/#workshops",
    label: "See workshops",
    icon: <TrainingIcon />,
  },
  {
    title: "Agents & Automation",
    description:
      "Accelerate growth by automating key processes with tailored AI solutions, using the tools you already have as much as possible.",
    href: "/#contact",
    label: "Talk to us",
    icon: <BuildIcon />,
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-28 py-section-sm sm:py-section">
      <div className="shell">
        <SectionHeading
          centered
          eyebrow="What we do"
          title={
            <>
              From AI interest to <span className="text-white/45">AI enabled.</span>
            </>
          }
          description="We combine strategy, training and implementation, so your team does not leave a workshop inspired and then return to the same way of working."
        />

        <div className="mt-14 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-4">
          <article className="flex flex-col justify-between rounded-[1.15rem] bg-fg p-7 text-ink sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-ink/45 uppercase">
                Our work
              </p>
              <h3 className="mt-6 max-w-[12ch] text-3xl leading-[1.05] font-semibold tracking-[-0.04em]">
                Three ways we put AI to work.
              </h3>
            </div>
            <a
              href="/#calendar"
              className="mt-10 inline-flex w-fit items-center gap-2 rounded-sm bg-ink px-5 py-2.5 text-sm font-medium text-fg transition duration-300 hover:bg-ink/80"
            >
              Book a discovery call
              <Arrow />
            </a>
          </article>

          {pathways.map((pathway) => (
            <article key={pathway.title} className="pathway-card">
              <div className="pathway-card-inner">
                {pathway.icon}
                <h3 className="mt-6 text-xl leading-snug font-semibold tracking-[-0.03em]">
                  {pathway.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {pathway.description}
                </p>
                <a
                  href={pathway.href}
                  className="mt-8 inline-flex w-fit items-center gap-2 border border-line-strong px-4 py-2.5 text-sm font-medium text-fg transition duration-300 hover:border-fg hover:bg-white/[0.06]"
                >
                  {pathway.label}
                  <Arrow />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconFrame({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-12 place-items-center rounded-full border border-line-strong text-fg">
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </span>
  );
}

function StrategyIcon() {
  return (
    <IconFrame>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2" />
    </IconFrame>
  );
}

function TrainingIcon() {
  return (
    <IconFrame>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </IconFrame>
  );
}

function BuildIcon() {
  return (
    <IconFrame>
      <circle cx="6" cy="7" r="2.25" />
      <circle cx="17.5" cy="6.5" r="2.25" />
      <circle cx="12" cy="17.5" r="2.25" />
      <path d="M8 8.4 10.3 15.4M15.5 8.2 13.5 15.4" />
    </IconFrame>
  );
}
