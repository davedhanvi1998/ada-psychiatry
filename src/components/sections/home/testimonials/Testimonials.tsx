import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LazyTestimonialsCarousel } from "./LazyTestimonialsCarousel";

/** "What Our Patients Are Saying": server-rendered section around the review carousel. */
export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="overflow-hidden bg-cream py-16 md:py-24 lg:pt-[110px] lg:pb-[90px]"
    >
      <Reveal className="container-site">
        <SectionHeading id="testimonials-heading">What Our Patients Are Saying</SectionHeading>
      </Reveal>
      <div className="mt-10 md:mt-11">
        <LazyTestimonialsCarousel />
      </div>
    </section>
  );
}
