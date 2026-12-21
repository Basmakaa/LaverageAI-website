import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCarousel } from "@/components/ui/TestimonialCarousel";
import { testimonials } from "@/lib/content";

export function Feedback() {
  return (
    <section id="feedback" className="scroll-mt-28 py-section-sm sm:py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="Customer feedback"
          title={
            <>
              Trusted by the teams <span className="text-white/45">we already train.</span>
            </>
          }
          description="Workshops and implementation, in their words. These are people who have sat in the room with us."
        />

        <Reveal className="mt-16">
          <TestimonialCarousel items={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}
