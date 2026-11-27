"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_SOFT } from "@/lib/motion";

const offsets = {
  bottom: { x: 0, y: 36 },
  left: { x: -48, y: 0 },
  right: { x: 48, y: 0 },
  none: { x: 0, y: 0 },
} as const;

interface RevealProps {
  children: ReactNode;
  /** Direction the content travels in from. */
  from?: keyof typeof offsets;
  delay?: number;
  className?: string;
}

/**
 * Fades content in, with a small slide, the first time it scrolls into view.
 * `data-reveal` lets the root layout show it when JavaScript is unavailable.
 */
export function Reveal({ children, from = "bottom", delay = 0, className }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay, ease: EASE_SOFT }}
    >
      {children}
    </m.div>
  );
}
