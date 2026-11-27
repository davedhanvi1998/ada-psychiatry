import Image from "next/image";
import type { TreatmentIntroContent } from "@/types/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Organic tan shape tucked under the left edge of the header. */
function CornerBlob() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 422 104"
      preserveAspectRatio="none"
      className="pointer-events-none absolute top-0 left-0 h-auto w-[170px] sm:w-[260px] lg:w-[422px]"
    >
      <path
        d="M0 0H422C405 22 360 32 300 34C240 36 205 34 170 48C135 62 110 90 60 99C40 102 20 103 0 103Z"
        className="fill-tan"
      />
    </svg>
  );
}

/** Treatment page opener: title and subtitle, then a text block beside a photo. */
export function TreatmentIntro({ content }: { content: TreatmentIntroContent }) {
  const { title, subtitleLead, subtitle, feature } = content;

  return (
    <section className="relative overflow-hidden bg-cream">
      <CornerBlob />
      <div className="relative mx-auto max-w-[1209px] px-5 pt-20 pb-16 md:pt-[86px] md:pb-[100px]">
        <div className="text-center motion-safe:animate-rise">
          <SectionHeading as="h1">{title}</SectionHeading>
          <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-8 tracking-[0.02em] text-muted md:text-[19px] md:leading-9">
            <strong className="font-semibold text-ink">{subtitleLead}</strong> {subtitle}
          </p>
        </div>

        <div className="mt-14 grid items-center gap-10 md:mt-16 lg:mt-[53px] lg:grid-cols-[minmax(0,1fr)_323px] lg:gap-[65px]">
          <div className="motion-safe:animate-rise">
            <h2 className="font-serif text-[28px] leading-tight font-bold md:text-[32px]">
              {feature.heading}
            </h2>
            <p className="mt-5 text-[17px] leading-[34px] tracking-[0.03em] md:mt-6 md:text-[19px] md:leading-[41px]">
              {feature.body}
            </p>
          </div>
          <div className="mx-auto w-full max-w-[323px] motion-safe:animate-rise">
            <div className="group overflow-hidden rounded-2xl">
              <Image
                src={feature.image.src}
                alt={feature.image.alt}
                sizes="323px"
                placeholder="blur"
                preload
                className="aspect-[323/364] w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
