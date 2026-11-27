import { cn } from "@/lib/cn";

interface WaveDividerProps {
  /** Color above the wave line. */
  topColor: string;
  /** Color below the wave line. */
  bottomColor: string;
  /** Number of full waves across the width. */
  waves?: number;
  /** Height classes for the divider. */
  className?: string;
}

const VIEW_WIDTH = 1440;
const VIEW_HEIGHT = 40;

/** Builds a smooth sine-like path across the full width using quadratic curves. */
function buildWavePath(waves: number) {
  const half = VIEW_WIDTH / (waves * 2);
  const mid = VIEW_HEIGHT / 2;
  let d = `M0 ${mid} Q ${half / 2} 0 ${half} ${mid}`;
  for (let x = half * 2; x <= VIEW_WIDTH + 0.01; x += half) d += ` T ${x} ${mid}`;
  return `${d} V ${VIEW_HEIGHT} H 0 Z`;
}

/** Wavy edge between two section backgrounds. */
export function WaveDivider({ topColor, bottomColor, waves = 5, className }: WaveDividerProps) {
  return (
    <div
      aria-hidden
      className={cn("h-6 w-full md:h-10", className)}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        preserveAspectRatio="none"
        className="block size-full"
      >
        <path d={buildWavePath(waves)} fill={bottomColor} />
      </svg>
    </div>
  );
}
