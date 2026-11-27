import { cn } from "@/lib/cn";
import { PauseIcon, PlayIcon } from "./icons";

const toneClasses = {
  light: "text-gold-soft hover:text-white",
  gold: "text-gold hover:text-ink",
} as const;

interface CarouselToggleProps {
  playing: boolean;
  onToggle: () => void;
  /** What is being played, for the accessible name ("Pause testimonials"). */
  label: string;
  tone?: keyof typeof toneClasses;
  className?: string;
}

/** Pause/play control for an autoplaying carousel. */
export function CarouselToggle({
  playing,
  onToggle,
  label,
  tone = "gold",
  className,
}: CarouselToggleProps) {
  const Icon = playing ? PauseIcon : PlayIcon;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`${playing ? "Pause" : "Play"} ${label}`}
      className={cn(
        "grid size-6 cursor-pointer place-items-center rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold",
        toneClasses[tone],
        className,
      )}
    >
      <Icon className="size-[18px]" />
    </button>
  );
}
