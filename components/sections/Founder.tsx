import Image from "next/image";

import { Reveal } from "@/components/animations/Reveal";

const founderLogos = [
  {
    src: "/logos/women-in-stem-excellence.jpg",
    alt: "Women in STEM Excellence Award",
    width: 1024,
    height: 360,
    className: "h-7 w-auto rounded-sm sm:h-8",
  },
  {
    src: "/logos/claude-certified-trainer.jpg",
    alt: "Claude Certified Trainer",
    width: 1024,
    height: 364,
    className: "h-7 w-auto rounded-sm sm:h-8",
  },
  {
    src: "/logos/svf-badge.jpg",
    alt: "Silicon Valley Fellowship",
    width: 584,
    height: 198,
    className: "h-7 w-auto rounded-sm sm:h-8",
  },
  {
    src: "/logos/google-developers.png",
    alt: "Google Developers",
    width: 1024,
    height: 178,
    className: "h-4 w-auto sm:h-5",
  },
] as const;

export function Founder() {
  return (
    <section id="founder" className="scroll-mt-28 py-section-sm sm:py-section">
      <div className="shell">
        <Reveal className="grid items-center gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden lg:mx-0">
            <Image
              src="/gallery/founder.jpg"
              alt="Basma Kaanane speaking at an event"
              fill
              className="object-cover object-[center_15%] grayscale"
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
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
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
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Basma is a tech entrepreneur and software engineer with a natural curiosity for
              technology, business, education and the intersection of the three. She has worn many
              hats throughout her career, exploring everything from full-stack development to
              agentic AI and physical AI. Her experience has shaped her ability to look beyond the
              technology itself and understand how it can solve real-world problems.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              A Women in STEM Excellence Award recipient, Silicon Valley Fellowship alumna, keynote
              speaker, and approved Anthropic SMB trainer, Basma is passionate about bridging the
              gap between technological innovation and its practical adoption.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              She founded LaverageAI with a clear mission: to democratize access to AI. She believes
              that the ability to leverage AI should not be a privilege reserved for large
              corporations with extensive resources and technical teams. Small and medium-sized
              businesses, often the ones that stand to benefit the most, should have an equal
              opportunity to thrive in this technological shift.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Through LaverageAI, she helps businesses move beyond the AI hype, identify meaningful
              opportunities, and turn emerging technologies into tangible business value.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
