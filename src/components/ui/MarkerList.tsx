import type { ReactNode } from "react";
import type { ListMarker } from "@/types/content";
import { cn } from "@/lib/cn";

/** Circle-and-cross marker used in the ADHD symptom lists. */
function PlusMarker({ tone }: { tone: "gold" | "dark" }) {
  return (
    <svg
      viewBox="0 0 26 26"
      aria-hidden
      className={cn("size-[26px] shrink-0", tone === "gold" ? "text-gold" : "text-ink")}
    >
      <circle cx="13" cy="13" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 7h4v4h4v4h-4v4h-4v-4H7v-4h4z" fill="currentColor" />
    </svg>
  );
}

const markers: Record<ListMarker, ReactNode> = {
  "plus-gold": <PlusMarker tone="gold" />,
  "plus-dark": <PlusMarker tone="dark" />,
  dot: <span aria-hidden className="mt-[0.55em] size-2 shrink-0 rounded-full bg-gold" />,
  oval: (
    <span aria-hidden className="mt-[0.5em] h-[9px] w-1.5 shrink-0 rounded-full bg-gold-sheen" />
  ),
};

const rowClasses: Record<ListMarker, string> = {
  "plus-gold": "items-center gap-3.5 py-[17px] text-[17px] md:text-[19px]",
  "plus-dark": "items-center gap-3.5 py-[17px] text-[17px] md:text-[19px]",
  dot: "gap-3 py-3.5 text-[17px] md:text-[19px]",
  oval: "gap-3 py-2.5 text-[17px] md:text-[19px]",
};

interface MarkerListProps {
  items: string[];
  marker: ListMarker;
  className?: string;
}

/** Bulleted list with a custom marker and hairline dividers between rows. */
export function MarkerList({ items, marker, className }: MarkerListProps) {
  return (
    <ul className={cn("divide-y divide-gold-light/25", className)}>
      {items.map((item, index) => (
        <li
          key={`${item}-${index}`}
          className={cn("flex leading-snug tracking-[0.02em]", rowClasses[marker])}
        >
          {markers[marker]}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
