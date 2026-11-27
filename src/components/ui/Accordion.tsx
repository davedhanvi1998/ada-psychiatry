"use client";

import { useId, useState, type ReactNode } from "react";
import MuiAccordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import { cn } from "@/lib/cn";
import { MinusIcon, PlusIcon } from "./icons";

interface AccordionItem {
  title: string;
  body: string;
}

/** Thin plus that folds into a minus (the vertical stroke collapses) when opened. */
function PlusMinusIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      className="size-6"
    >
      <path d="M1.5 12h21" />
      <path
        d="M12 1.5v21"
        className={cn(
          "origin-center transition-transform duration-300 ease-soft",
          open && "scale-y-0",
        )}
      />
    </svg>
  );
}

interface VariantStyle {
  divider: string;
  summaryPy: number;
  icon: (open: boolean) => ReactNode;
  titleClass: string;
  bodyClass: string;
  bodyIndent: string;
  bodyPb: number;
  /** Pulls the answer up under its question (negative = closer), in MUI spacing units. */
  bodyMt: number;
}

const variants = {
  /** "Why Choose Us": gold dividers, bold icons. */
  feature: {
    divider: "1.5px solid #e1b74e",
    summaryPy: 1.25,
    icon: (open) =>
      open ? <MinusIcon className="size-[30px]" /> : <PlusIcon className="size-[30px]" />,
    titleClass: "text-xl md:text-[22px]",
    bodyClass: "text-base leading-[27px] text-ink/80 md:text-lg",
    bodyIndent: "50px",
    bodyPb: 2.5,
    bodyMt: 0,
  },
  /** FAQ: hairline dividers, thin animated plus/minus icon. */
  faq: {
    divider: "1px solid rgba(20, 20, 20, 0.08)",
    summaryPy: 3,
    icon: (open) => <PlusMinusIcon open={open} />,
    titleClass: "text-lg md:text-2xl",
    bodyClass: "text-base leading-7 md:text-[22px] md:leading-8",
    bodyIndent: "44px",
    bodyPb: 3.5,
    bodyMt: -1,
  },
} satisfies Record<string, VariantStyle>;

interface AccordionProps {
  items: AccordionItem[];
  variant?: keyof typeof variants;
}

/** Single-open MUI accordion with the plus/minus icon on the left, per the design. */
export function Accordion({ items, variant = "feature" }: AccordionProps) {
  const [expanded, setExpanded] = useState<number | false>(0);
  const idPrefix = useId();
  const style = variants[variant];

  return (
    <div>
      {items.map((item, index) => {
        const isOpen = expanded === index;
        const isLast = index === items.length - 1;

        return (
          <MuiAccordion
            key={item.title}
            expanded={isOpen}
            onChange={(_, open) => setExpanded(open ? index : false)}
            disableGutters
            square
            elevation={0}
            sx={{
              bgcolor: "transparent",
              "&::before": { display: "none" },
              borderBottom: isLast ? "none" : style.divider,
            }}
          >
            <AccordionSummary
              aria-controls={`${idPrefix}-panel-${index}`}
              id={`${idPrefix}-header-${index}`}
              expandIcon={style.icon(isOpen)}
              sx={{
                px: 0,
                py: style.summaryPy,
                gap: 2.5,
                flexDirection: "row-reverse",
                "& .MuiAccordionSummary-content": { m: 0 },
                "& .MuiAccordionSummary-expandIconWrapper": {
                  color: "#141414",
                  transform: "none !important",
                },
                "&:hover .accordion-title": { color: "#c18c2c" },
              }}
            >
              <span
                className={cn(
                  "accordion-title font-serif font-bold transition-colors duration-300",
                  style.titleClass,
                )}
              >
                {item.title}
              </span>
            </AccordionSummary>
            {/* MUI gives the panel region the id named by aria-controls above. */}
            <AccordionDetails
              sx={{ pl: style.bodyIndent, pr: 0, pt: 0, pb: style.bodyPb, mt: style.bodyMt }}
            >
              <p className={cn("tracking-[0.04em] capitalize", style.bodyClass)}>{item.body}</p>
            </AccordionDetails>
          </MuiAccordion>
        );
      })}
    </div>
  );
}
