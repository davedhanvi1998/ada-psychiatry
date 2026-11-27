import type { NavLink } from "@/types/content";
import { GoldButton } from "@/components/ui/GoldButton";
import { QuoteIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

interface QuoteCtaProps {
  quote: string;
  cta: NavLink;
}

/** Sand band with a pull quote and a single call to action. */
export function QuoteCta({ quote, cta }: QuoteCtaProps) {
  return (
    <section aria-label="Get started" className="bg-sand px-5 py-12 text-center md:py-[60px]">
      <Reveal>
        <QuoteIcon className="mx-auto size-10 md:size-12" />
        <p className="mx-auto mt-2 max-w-[900px] font-serif text-[28px] leading-tight font-bold md:text-[40px]">
          {quote}
        </p>
        <GoldButton href={cta.href} size="lg" withArrow wide className="mt-8 md:mt-[38px]">
          {cta.label}
        </GoldButton>
      </Reveal>
    </section>
  );
}
