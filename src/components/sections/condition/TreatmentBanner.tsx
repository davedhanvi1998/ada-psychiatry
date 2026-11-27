import Image from "next/image";
import logoMark from "@/assets/images/brand/logo-mark.svg";
import { siteConfig } from "@/config/site";
import type { ConditionPageContent } from "@/types/content";
import { Reveal } from "@/components/ui/Reveal";
import { WaveDivider } from "@/components/ui/WaveDivider";

/** Black band: outlined card crossed by a full-bleed gold ribbon carrying the logo. */
export function TreatmentBanner({ content }: { content: ConditionPageContent["banner"] }) {
  return (
    <section
      aria-labelledby="treatment-banner-heading"
      className="overflow-x-clip bg-black text-white"
    >
      <div className="container-content pt-10 md:pt-[51px]">
        <Reveal>
          <div className="rounded-2xl border border-gold pt-6 pb-8 md:pt-[29px] md:pb-[43px]">
            {/* Breaks out of the card to span the full viewport width. */}
            <div className="relative left-1/2 flex h-16 w-screen -translate-x-1/2 items-center justify-center gap-3 bg-gold-sheen md:h-20 md:gap-4">
              <Image
                src={logoMark}
                alt=""
                width={54}
                height={54}
                className="size-11 md:size-[54px]"
              />
              <span className="font-sans text-2xl font-bold text-ink md:text-[30px]">
                {siteConfig.name}
              </span>
            </div>

            <div className="px-5 md:px-[60px]">
              <h2
                id="treatment-banner-heading"
                className="mt-8 text-center font-serif text-xl font-bold md:mt-10 md:text-[22px]"
              >
                {content.heading}
              </h2>
              <div className="mt-5 space-y-6 text-body md:mt-6">
                {content.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <WaveDivider
        topColor="#000"
        bottomColor="var(--color-cream)"
        waves={7}
        className="mt-6 h-6 md:mt-[50px] md:h-10"
      />
    </section>
  );
}
