import Image from "next/image";
import type { ConditionPageContent } from "@/types/content";
import { WaveDivider } from "@/components/ui/WaveDivider";

/**
 * Condition page opener: eyebrow and title, then a wide photo overlapping a
 * gold-outlined intro card. The overlap is a share of the container width
 * (margin/padding percentages resolve against width), so it scales with the photo.
 */
export function ConditionHero({ content }: { content: ConditionPageContent["hero"] }) {
  return (
    <section className="bg-sand">
      <div className="container-content pt-10 pb-12 md:pt-[68px] md:pb-[64px]">
        <div className="text-center motion-safe:animate-rise">
          <p className="text-lg tracking-[0.02em] text-muted md:text-xl">{content.eyebrow}</p>
          <h1 className="mt-1 heading-section md:mt-2">{content.title}</h1>
        </div>

        <div className="mt-8 motion-safe:animate-rise md:mt-[46px]">
          <div className="relative z-10 overflow-hidden rounded-[20px] lg:mx-9">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              sizes="(min-width: 1280px) 1113px, 94vw"
              placeholder="blur"
              preload
              className="aspect-[1113/497] w-full object-cover"
            />
          </div>
          <div className="-mt-[21%] rounded-[20px] border-2 border-gold px-5 pt-[calc(21%_+_24px)] pb-7 md:px-9 md:pt-[calc(21%_+_29px)] md:pb-9">
            <p className="text-body md:leading-9">{content.intro}</p>
          </div>
        </div>
      </div>
      <WaveDivider
        topColor="var(--color-sand)"
        bottomColor="var(--color-cream)"
        waves={8}
        className="h-5 md:h-[30px]"
      />
    </section>
  );
}
