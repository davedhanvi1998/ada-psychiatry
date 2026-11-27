import type { FaqContent } from "@/types/content";
import { Accordion } from "@/components/ui/Accordion";
import { GoldButton } from "@/components/ui/GoldButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

interface FaqSectionProps {
  content: FaqContent;
  /** Anchor id, so other pages can link to this section. */
  id?: string;
  className?: string;
}

/** "Frequently asked questions": single-open accordion with a "See all FAQ" link. */
export function FaqSection({ content, id = "faq", className }: FaqSectionProps) {
  const items = content.items.map(({ question, answer }) => ({ title: question, body: answer }));
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("bg-cream pt-6 pb-16 md:pt-[70px] md:pb-20", className)}
    >
      <div className="container-site">
        <Reveal>
          <SectionHeading id={headingId}>{content.heading}</SectionHeading>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-8 max-w-[1100px] md:mt-10">
          <Accordion items={items} variant="faq" />
        </Reveal>
        <Reveal className="mt-8 flex justify-center">
          <GoldButton href={content.cta.href} size="lg" withArrow wide>
            {content.cta.label}
          </GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
