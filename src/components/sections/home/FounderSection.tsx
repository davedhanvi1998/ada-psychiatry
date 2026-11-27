import Image from "next/image";
import { founder } from "@/content/home";
import { GoldButton } from "@/components/ui/GoldButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Founder photo overlapping a gold-outlined bio card. */
export function FounderSection() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="bg-sand py-16 md:py-24 lg:py-[90px]"
    >
      <div className="container-site">
        <div className="flex flex-col items-center lg:flex-row lg:items-center">
          <Reveal
            from="left"
            className="relative z-10 w-full max-w-[560px] lg:w-[45%] lg:max-w-none lg:shrink-0"
          >
            <div className="group overflow-hidden rounded-2xl shadow-[0_20px_40px_-24px_rgba(0,0,0,0.45)]">
              <Image
                src={founder.image}
                alt={`${founder.name}, founder of Ada Psychiatry`}
                sizes="(min-width: 1024px) 510px, (min-width: 640px) 560px, 92vw"
                placeholder="blur"
                className="aspect-[510/330] w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]"
              />
            </div>
          </Reveal>

          <Reveal
            from="right"
            delay={0.1}
            className="-mt-10 w-full rounded-[20px] border-2 border-gold-light px-6 pt-16 pb-10 sm:px-10 lg:mt-0 lg:-ml-[8.5%] lg:pt-11 lg:pr-14 lg:pb-11 lg:pl-[calc(8.5%+56px)]"
          >
            <SectionHeading id="founder-heading" align="left" className="lg:pl-4">
              {founder.heading}
            </SectionHeading>
            <p className="mt-4 font-serif text-[22px] font-semibold">{founder.name}</p>
            <p className="mt-1 text-lg font-medium tracking-wide md:text-xl">
              {founder.credentials}
            </p>
            <blockquote className="mt-5 text-[17px] leading-[26px] tracking-[0.02em] md:text-lg">
              {founder.quote}
            </blockquote>
            <GoldButton href={founder.cta.href} withArrow className="mt-6">
              {founder.cta.label}
            </GoldButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
