import { gettingStarted } from "@/content/home";
import { GoldButton } from "@/components/ui/GoldButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepIcon } from "@/components/ui/StepIcon";

/** Black band between gold rules: four numbered steps joined by dotted lines, plus a CTA. */
export function GettingStarted() {
  const { heading, steps, cta } = gettingStarted;

  return (
    <section aria-labelledby="getting-started-heading" className="bg-black text-white">
      <div aria-hidden className="h-1.5 bg-gold-gradient" />

      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:pt-[52px] md:pb-14">
        <Reveal>
          <SectionHeading
            id="getting-started-heading"
            className="mx-auto max-w-[460px] gold-text leading-[1.5]"
          >
            {heading}
          </SectionHeading>
        </Reveal>

        <ol className="mx-auto mt-10 grid max-w-[1400px] gap-y-12 sm:grid-cols-2 md:mt-8 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal
                delay={i * 0.12}
                className="group relative flex flex-col items-center px-4 text-center"
              >
                <StepIcon
                  name={step.icon}
                  className="size-12 transition-transform duration-500 ease-soft group-hover:-translate-y-1"
                />
                <span className="mt-4 font-serif text-[26px] leading-none font-medium text-gold-light">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 max-w-[230px] text-[13px] leading-5 tracking-[0.04em]">
                  {step.title}
                </p>

                {/* Dotted connector to the next step (desktop row only). */}
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-6 right-[calc(-50%+88px)] left-[calc(50%+88px)] hidden border-t-2 border-dotted border-white/70 lg:block"
                  />
                )}
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-12 flex justify-center">
          <GoldButton href={cta.href} size="lg" withArrow>
            {cta.label}
          </GoldButton>
        </Reveal>
      </div>

      <div aria-hidden className="h-1.5 bg-gold-gradient" />
    </section>
  );
}
