import Image from "next/image";
import type { SymptomSectionContent } from "@/types/content";
import { GoldButton } from "@/components/ui/GoldButton";
import { MarkerList } from "@/components/ui/MarkerList";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface SymptomSectionProps {
  content: SymptomSectionContent;
  id: string;
  className?: string;
}

/** Wide photo, an introduction, and two columns of symptoms. */
export function SymptomSection({ content, id, className }: SymptomSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <div className="container-content">
        <Reveal>
          <SectionHeading id={headingId} className="md:text-[36px]">
            {content.heading}
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 overflow-hidden rounded-[20px] md:mt-[46px]">
          <Image
            src={content.image.src}
            alt={content.image.alt}
            sizes="(min-width: 1280px) 1183px, 94vw"
            placeholder="blur"
            className="aspect-[1183/497] w-full object-cover"
          />
        </Reveal>

        <p className="mt-8 text-body md:mt-10 md:leading-9">{content.description}</p>

        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-2 md:gap-x-12 lg:gap-x-[88px]">
          {content.lists.map((list, index) => (
            <Reveal key={list.title} delay={index * 0.1}>
              <h3 className="border-b border-gold pb-3.5 font-serif text-lg font-bold">
                {list.title}
              </h3>
              <MarkerList items={list.items} marker={list.marker} />
            </Reveal>
          ))}
        </div>

        {content.cta && (
          <div className="mt-10 flex justify-center md:mt-[45px]">
            <GoldButton href={content.cta.href} size="lg" withArrow wide>
              {content.cta.label}
            </GoldButton>
          </div>
        )}
      </div>
    </section>
  );
}
