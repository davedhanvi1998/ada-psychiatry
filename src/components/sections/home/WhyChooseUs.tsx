import Image from "next/image";
import { whyChooseUs } from "@/content/home";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Framed photo beside an accordion of reasons to choose the practice. */
export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="bg-sand py-16 md:py-24 lg:py-[90px]"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 md:px-10 lg:grid-cols-[minmax(0,627fr)_minmax(0,560fr)] lg:gap-[50px] xl:px-[78px]">
        <Reveal from="left" className="relative mr-5 mb-5 lg:mr-6">
          {/* Offset gold frame behind the photo */}
          <span
            aria-hidden
            className="absolute top-[12%] -right-5 -bottom-5 left-5 border-[1.5px] border-gold-light lg:-right-6 lg:left-6"
          />
          <div className="group relative overflow-hidden">
            <Image
              src={whyChooseUs.image.src}
              alt={whyChooseUs.image.alt}
              sizes="(min-width: 1024px) 630px, 92vw"
              placeholder="blur"
              className="aspect-[627/441] w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]"
            />
          </div>
        </Reveal>

        <Reveal from="right" delay={0.1} className="lg:max-w-[547px]">
          <SectionHeading id="why-us-heading" align="left" className="leading-[1.35]">
            {whyChooseUs.heading}
          </SectionHeading>
          <div className="mt-6">
            <Accordion items={whyChooseUs.features} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
