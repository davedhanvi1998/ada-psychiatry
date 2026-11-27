import { treatments } from "@/content/home";
import type { Treatment } from "@/types/content";
import { CircleImage } from "@/components/ui/CircleImage";
import { GoldButton } from "@/components/ui/GoldButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { cn } from "@/lib/cn";

/** One image/text row; `reversed` puts the image on the right (alternating layout). */
function TreatmentRow({ treatment, reversed }: { treatment: Treatment; reversed: boolean }) {
  return (
    <article
      id={treatment.id}
      className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16"
    >
      <Reveal
        from={reversed ? "right" : "left"}
        className={cn("mx-auto w-full max-w-[340px] md:max-w-[422px]", reversed && "md:order-2")}
      >
        <CircleImage src={treatment.image} alt="" />
      </Reveal>

      <Reveal
        from={reversed ? "left" : "right"}
        delay={0.1}
        className={reversed ? "md:order-1" : ""}
      >
        <h3 className="font-serif text-[28px] leading-tight font-bold md:text-[32px]">
          {treatment.title}
        </h3>
        <p className="mt-5 font-serif text-[17px] leading-[30px] md:mt-7 md:text-lg md:leading-[34px]">
          {treatment.description}
        </p>
        <GoldButton href={treatment.href} font="serif" className="mt-8 md:mt-12 md:h-[52px]">
          Learn More<span className="sr-only"> about {treatment.title.toLowerCase()}</span>
        </GoldButton>
      </Reveal>
    </article>
  );
}

/** "Our Treatment Focus": alternating circular-photo rows. */
export function TreatmentFocus() {
  return (
    <section id="treatment" aria-labelledby="treatment-heading" className="bg-cream">
      <WaveDivider
        topColor="var(--color-sand)"
        bottomColor="var(--color-cream)"
        waves={3}
        className="h-5 md:h-8"
      />
      <div className="container-site pt-14 pb-20 md:pt-20 md:pb-24">
        <Reveal>
          <SectionHeading id="treatment-heading">Our Treatment Focus</SectionHeading>
        </Reveal>
        <div className="mt-12 flex flex-col gap-20 md:mt-16 md:gap-24">
          {treatments.map((treatment, i) => (
            <TreatmentRow key={treatment.id} treatment={treatment} reversed={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
