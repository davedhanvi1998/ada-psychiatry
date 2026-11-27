import Image from "next/image";
import type { ConsultationCtaContent } from "@/types/content";
import { GoldButton } from "@/components/ui/GoldButton";
import { Reveal } from "@/components/ui/Reveal";

const buttonClass = "h-[54px] min-w-[192px] px-6 text-[15px] font-semibold";

/** Clinician photo beside a "book a consultation" pitch with booking and phone buttons. */
export function ConsultationCta({ content }: { content: ConsultationCtaContent }) {
  return (
    <section
      aria-labelledby="consultation-heading"
      className="bg-cream pt-12 pb-6 md:pt-[88px] md:pb-10"
    >
      <div className="mx-auto grid max-w-[1152px] items-center gap-10 px-5 lg:grid-cols-[minmax(0,526px)_minmax(0,1fr)] lg:gap-[78px]">
        <Reveal from="left" className="mx-auto w-full max-w-[526px]">
          <div className="group overflow-hidden rounded-[11px] bg-silver">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              sizes="(min-width: 1024px) 526px, 92vw"
              placeholder="blur"
              className="aspect-[526/543] w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
            />
          </div>
        </Reveal>

        <Reveal from="right" delay={0.1}>
          <h2
            id="consultation-heading"
            className="max-w-[470px] font-serif text-[30px] leading-[1.4] font-bold md:text-[40px] md:leading-[54px]"
          >
            {content.heading}
          </h2>
          <p className="mt-3 max-w-[500px] text-[17px] leading-8 tracking-[0.02em] md:mt-4 md:text-xl">
            {content.text}
          </p>
          <div className="mt-7 flex flex-wrap gap-4 md:gap-5">
            <GoldButton href={content.primary.href} withArrow className={buttonClass}>
              {content.primary.label}
            </GoldButton>
            <GoldButton href={content.phone.href} variant="outline" className={buttonClass}>
              {content.phone.label}
            </GoldButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
