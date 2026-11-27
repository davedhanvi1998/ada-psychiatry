import type { ReactNode } from "react";
import type { StepIconName } from "@/types/content";

/*
 * Line icons for "Four Simple Steps To Get Started": white outlines with gold
 * accents, drawn for a black background (shapes that overlap use a black fill
 * to knock out the lines behind them).
 */

const GOLD = "var(--color-gold-light)";
const KNOCKOUT = "#000";

const icons: Record<StepIconName, ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="4.5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v3M16 3v3" />
      {[7, 10.4, 13.8, 17.2].map((cx) => (
        <circle key={cx} cx={cx} cy="12.6" r="1.05" />
      ))}
      <g stroke={GOLD}>
        {[10.4, 13.8, 17.2].map((cx) => (
          <circle key={cx} cx={cx} cy="16.2" r="1.05" />
        ))}
        <circle cx="5.6" cy="18.4" r="3.3" fill={KNOCKOUT} />
        <path d="m4.2 18.5 1 1 2-2.2" />
      </g>
    </>
  ),
  handshake: (
    <>
      <path d="M12 1.6v2.3M7.9 2.6l1.2 1.6M16.1 2.6l-1.2 1.6" stroke={GOLD} />
      <g transform="translate(1.2 4.6) scale(0.9)">
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </g>
    </>
  ),
  consult: (
    <>
      {/* Two speech bubbles */}
      <path d="M5.5 1.5h5a3 3 0 0 1 0 6h-4l-2.5 2v-2.3a3 3 0 0 1 1.5-5.7z" stroke={GOLD} />
      <path d="M13.5 4.5h5a3 3 0 0 1 1.5 5.6v2.2l-2.5-1.8h-4a3 3 0 0 1 0-6z" fill={KNOCKOUT} />
      <g fill={GOLD} stroke="none">
        <circle cx="14.4" cy="7.5" r="0.65" />
        <circle cx="16.4" cy="7.5" r="0.65" />
        <circle cx="18.4" cy="7.5" r="0.65" />
      </g>
      {/* Two people */}
      <circle cx="7.5" cy="15" r="2" />
      <path d="M4 22.5v-1.2a3.3 3.3 0 0 1 3.3-3.3h.4a3.3 3.3 0 0 1 3.3 3.3v1.2z" />
      <circle cx="16.5" cy="15" r="2" />
      <path d="M13 22.5v-1.2a3.3 3.3 0 0 1 3.3-3.3h.4a3.3 3.3 0 0 1 3.3 3.3v1.2z" />
    </>
  ),
  plan: (
    <>
      <rect x="4.5" y="3.5" width="15" height="19" rx="1.8" />
      <rect x="8.5" y="1.5" width="7" height="3.6" rx="1" fill={KNOCKOUT} />
      {[9, 13.25, 17.5].map((y) => (
        <g key={y}>
          <rect x="7.3" y={y - 1.1} width="2.2" height="2.2" rx="0.3" />
          <path d={`M11.5 ${y - 0.6}h5M11.5 ${y + 0.9}h3`} stroke={GOLD} />
        </g>
      ))}
    </>
  ),
};

export function StepIcon({ name, className = "" }: { name: StepIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {icons[name]}
    </svg>
  );
}
