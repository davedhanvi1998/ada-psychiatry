import { cn } from "@/lib/cn";

const toneClasses = {
  light: "text-gold-soft",
  gold: "text-gold",
} as const;

/** Inactive outlines are dimmed on the dark hero, per the design. */
const inactiveOpacity = { light: 0.55, gold: 1 } as const;

interface HexagonPaginationProps {
  count: number;
  activeIndex: number;
  /** Omit to render a non-interactive placeholder (before the carousel loads). */
  onSelect?: (index: number) => void;
  label: string;
  /** `light` = pale gold for dark backgrounds (hero), `gold` = solid gold (light backgrounds). */
  tone?: keyof typeof toneClasses;
  className?: string;
}

/**
 * Honeycomb-style slide picker matching the Figma hexagon dots
 * (14×16 hexagons on a 24px pitch; each button keeps a 24px tap target).
 */
export function HexagonPagination({
  count,
  activeIndex,
  onSelect,
  label,
  tone = "gold",
  className,
}: HexagonPaginationProps) {
  const interactive = Boolean(onSelect);

  return (
    <div
      role={interactive ? "group" : undefined}
      aria-label={interactive ? label : undefined}
      aria-hidden={interactive ? undefined : true}
      className={cn("flex items-center", toneClasses[tone], className)}
    >
      {Array.from({ length: count }, (_, index) => {
        const isActive = index === activeIndex;
        const hexagon = (
          <svg
            viewBox="0 0 20 22"
            aria-hidden
            className="h-4 w-[14px] transition-opacity duration-500"
            style={{ opacity: isActive ? 1 : inactiveOpacity[tone] }}
          >
            <polygon
              points="10,1.5 18.5,6.25 18.5,15.75 10,20.5 1.5,15.75 1.5,6.25"
              stroke="currentColor"
              strokeWidth="1.5"
              className="fill-current transition-[fill-opacity] duration-500"
              style={{ fillOpacity: isActive ? 1 : 0 }}
            />
          </svg>
        );

        if (!onSelect) {
          return (
            <span key={index} className="grid size-6 place-items-center">
              {hexagon}
            </span>
          );
        }

        return (
          <button
            key={index}
            type="button"
            aria-label={`Slide ${index + 1} of ${count}`}
            aria-current={isActive ? "true" : undefined}
            onClick={() => onSelect(index)}
            className="grid size-6 cursor-pointer place-items-center rounded-sm transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-gold"
          >
            {hexagon}
          </button>
        );
      })}
    </div>
  );
}
