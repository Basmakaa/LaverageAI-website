import Image from "next/image";

import { Reveal } from "@/components/animations/Reveal";

export function Founder() {
  return (
    <section id="founder" className="scroll-mt-28 py-section-sm sm:py-section">
      <div className="shell">
        <Reveal className="grid items-center gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden lg:mx-0">
            <Image
              src="/gallery/workshop-02.jpg"
              alt="Basma Kaanane speaking at a LaverageAI workshop"
              fill
              className="object-cover object-[center_20%] grayscale"
              sizes="(min-width: 1024px) 352px, 100vw"
            />
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-faint uppercase">
              The founder
            </p>
            <h2 className="mt-5 text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
              Basma Kaanane
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Basma is a software engineer who has stayed curious and worn different hats
              throughout her career, from full-stack development to agentic AI and physical AI
              projects. That range is how she learned to make technical work useful for people who
              are not engineers.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              She is a Women in STEM Excellence Award recipient, a Silicon Valley Fellowship
              alumna, and a keynote speaker. She is also an approved Anthropic SMB trainer. Through
              LaverageAI, she now helps small and medium businesses put AI to work in the jobs they
              already do.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
