import { Fragment } from "react";
import type { SymptomSectionContent } from "@/types/content";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { cn } from "@/lib/cn";
import { SymptomSection } from "./SymptomSection";

const tones = [
  { className: "bg-cream", color: "var(--color-cream)" },
  { className: "bg-sand", color: "var(--color-sand)" },
] as const;

const waveClass = "h-8 md:h-14";

/** Symptom sections on alternating backgrounds joined by gentle waves, ending on cream. */
export function SymptomSections({ sections }: { sections: SymptomSectionContent[] }) {
  const lastTone = tones[(sections.length - 1) % tones.length];

  return (
    <>
      {sections.map((section, index) => {
        const tone = tones[index % tones.length];
        const previousTone = tones[(index - 1 + tones.length) % tones.length];

        return (
          <Fragment key={section.heading}>
            {index > 0 && (
              <WaveDivider
                topColor={previousTone.color}
                bottomColor={tone.color}
                waves={1}
                className={waveClass}
              />
            )}
            <SymptomSection
              id={`symptoms-${index + 1}`}
              content={section}
              className={cn(
                tone.className,
                index === 0 ? "pt-16 md:pt-[86px]" : "pt-10 md:pt-[56px]",
                "pb-12 md:pb-[90px]",
              )}
            />
          </Fragment>
        );
      })}

      {lastTone !== tones[0] && (
        <WaveDivider
          topColor={lastTone.color}
          bottomColor={tones[0].color}
          waves={1}
          className={waveClass}
        />
      )}
    </>
  );
}
