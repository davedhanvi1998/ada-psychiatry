import { missionQuote } from "@/content/home";
import { QuoteIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { WaveDivider } from "@/components/ui/WaveDivider";

/** Black mission-statement band with wavy top and bottom edges. */
export function QuoteBanner() {
  return (
    <section aria-label="Our mission">
      <WaveDivider topColor="var(--color-cream)" bottomColor="#000" waves={7} />
      <div className="bg-black px-5 py-8 text-center">
        <Reveal>
          <QuoteIcon className="mx-auto size-11 text-gold md:size-14" />
          <p className="mx-auto mt-3 max-w-[820px] font-serif text-2xl leading-snug font-semibold text-white md:text-[32px]">
            {missionQuote}
          </p>
        </Reveal>
      </div>
      <WaveDivider topColor="#000" bottomColor="var(--color-cream)" waves={7} />
    </section>
  );
}
