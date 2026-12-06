import Image from "next/image";

import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";

const founderLogos = [
  {
    src: "/logos/women-in-stem-excellence.jpg",
    alt: "Women in STEM Excellence Award",
    width: 1024,
    height: 360,
    className: "h-10 w-auto rounded-sm sm:h-12",
  },
  {
    src: "/logos/claude-certified-trainer.jpg",
    alt: "Claude Certified Trainer",
    width: 1024,
    height: 364,
    className: "h-10 w-auto rounded-sm sm:h-12",
  },
  {
    src: "/logos/svf-badge.jpg",
    alt: "Silicon Valley Fellowship",
    width: 584,
    height: 198,
    className: "h-10 w-auto rounded-sm sm:h-12",
  },
  {
    src: "/logos/google-developers.png",
    alt: "Google Developers",
    width: 1024,
    height: 178,
    className: "h-6 w-auto sm:h-7",
  },
] as const;

export function Founder() {
  return (
    <section
      id="founder"
      className="relative scroll-mt-28 overflow-hidden border-y border-line py-section-sm sm:py-section"
    >
      <p
        aria-hidden="true"
        className="pointer-events-none absolute top-[4%] left-1/2 -translate-x-1/2 text-[20vw] leading-none font-semibold tracking-[-0.08em] text-white/[0.028] select-none lg:top-0 lg:text-[16vw]"
      >
        FOUNDER
      </p>

      <Parallax
        distance={80}
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] max-w-4xl lg:block"
      >
        <div
          aria-hidden="true"
          className="absolute top-[42%] left-[-12%] h-[42rem] w-[42rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.075)_0%,transparent_68%)]"
        />
      </Parallax>

      <div className="shell relative">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-faint uppercase">
            The founder
          </p>
          <h2 className="mt-5 max-w-5xl text-5xl leading-[0.92] font-semibold tracking-[-0.055em] text-balance sm:text-6xl lg:text-7xl xl:text-[5.75rem]">
            Basma <span className="text-white/40">Kaanane</span>
          </h2>
        </Reveal>

        <Reveal delay={0.06} className="mt-10 sm:mt-12">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 border-y border-line py-6 sm:gap-x-10 sm:py-8">
            {founderLogos.map((logo) => (
              <Image
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                quality={100}
                unoptimized
                className={logo.className}
              />
            ))}
          </div>
        </Reveal>

        <div className="relative mt-12 grid items-end gap-10 lg:mt-0 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] xl:gap-20">
          <Reveal className="relative z-10 mx-auto w-full max-w-md lg:mx-0 lg:max-w-none lg:-mt-8">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-3 border border-line sm:-inset-4" />
              <div className="pointer-events-none absolute top-0 left-0 h-9 w-9 border-t border-l border-white/40 sm:h-11 sm:w-11" />
              <div className="pointer-events-none absolute right-0 bottom-0 h-9 w-9 border-r border-b border-white/40 sm:h-11 sm:w-11" />

              <div className="relative aspect-[3/4] overflow-hidden bg-surface">
                <Image
                  src="/gallery/founder.jpg"
                  alt="Basma Kaanane speaking at an event"
                  fill
                  className="object-cover object-[center_15%] grayscale transition duration-700 ease-out hover:scale-[1.03]"
                  sizes="(min-width: 1280px) 416px, (min-width: 1024px) 384px, (min-width: 640px) 448px, 100vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15"
                />
              </div>
            </div>
          </Reveal>

          <div className="min-w-0 lg:pt-16 xl:pt-20">
            <Reveal delay={0.1}>
              <p className="max-w-2xl text-lg leading-relaxed text-fg/90 sm:text-xl">
                Basma is a tech entrepreneur and software engineer with a natural curiosity for
                technology, business, education and the intersection of the three. She has worn many
                hats throughout her career, working extensively across full-stack development,
                agentic AI, and physical AI. Her experience has shaped her ability to look beyond the
                technology itself and understand how it can solve real-world problems.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                A Women in STEM Excellence Award recipient, Silicon Valley Fellowship alumna,
                keynote speaker, and approved Anthropic SMB trainer, Basma is passionate about
                bridging the gap between technological innovation and its practical adoption.
              </p>
            </Reveal>

            <Reveal delay={0.16} className="mt-8 border-l border-white/25 pl-5 sm:mt-10 sm:pl-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-faint uppercase">
                The mission
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                She founded LaverageAI with a clear mission: to democratize access to AI. She
                believes that the ability to leverage AI should not be a privilege reserved for large
                corporations with extensive resources and technical teams. Small and medium-sized
                businesses, often the ones that stand to benefit the most, should have an equal
                opportunity to thrive in this technological shift.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Through LaverageAI, she helps businesses move beyond the AI hype, identify meaningful
                opportunities, and turn emerging technologies into tangible business value.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
