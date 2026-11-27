import type { MediaRowContent } from "@/types/content";
import { MediaRow } from "./MediaRow";

interface ConditionDetailsProps {
  rows: MediaRowContent[];
  label: string;
}

/** Causes and treatment as alternating photo/text rows. */
export function ConditionDetails({ rows, label }: ConditionDetailsProps) {
  return (
    <section aria-label={label} className="bg-cream pt-14 pb-16 md:pt-[114px] md:pb-[100px]">
      <div className="mx-auto max-w-[1240px] space-y-20 px-5 lg:space-y-[122px]">
        {rows.map((row, index) => (
          <MediaRow key={row.heading} content={row} reversed={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
