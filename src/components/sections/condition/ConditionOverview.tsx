import type { ConditionPageContent } from "@/types/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Outlined card with a ruled header, e.g. "What Is ADHD". */
export function ConditionOverview({ content }: { content: ConditionPageContent["overview"] }) {
  return (
    <section aria-labelledby="overview-heading" className="bg-cream pt-12 md:pt-[85px]">
      <Reveal className="container-content">
        <div className="rounded-[20px] border-[1.5px] border-gold">
          <SectionHeading
            id="overview-heading"
            className="border-b-[1.5px] border-gold px-5 py-6 md:py-[34px] md:text-[36px]"
          >
            {content.heading}
          </SectionHeading>
          <div className="space-y-6 px-5 py-7 text-body md:space-y-9 md:px-9 md:pt-[32px] md:pb-[38px] md:leading-9">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
