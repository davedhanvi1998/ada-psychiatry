import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRightIcon } from "./icons";

const sizeClasses = {
  sm: "h-11 px-6 text-[15px]",
  md: "h-[50px] px-8 text-[17px]",
  lg: "h-[54px] px-10 text-[17px] font-semibold sm:h-[62px] sm:px-[68px] sm:text-lg",
} as const;

const fontClasses = {
  sans: "font-sans",
  serif: "min-w-[180px] font-serif",
} as const;

const variantClasses = {
  solid:
    "bg-gold-gradient text-ink shadow-[0_6px_18px_-8px_rgba(193,140,44,0.7)] hover:bg-[position:35%_0] hover:shadow-[0_10px_24px_-8px_rgba(193,140,44,0.8)]",
  outline: "border-[1.5px] border-gold text-gold hover:bg-gold hover:text-white",
} as const;

interface GoldButtonProps extends Omit<ComponentProps<typeof Link>, "className" | "children"> {
  children: ReactNode;
  /** `sans` = Work Sans label, `serif` = Abhaya Libre label (treatment rows). */
  font?: keyof typeof fontClasses;
  size?: keyof typeof sizeClasses;
  variant?: keyof typeof variantClasses;
  withArrow?: boolean;
  /** Minimum width used by the full-width section CTAs in the designs. */
  wide?: boolean;
  className?: string;
}

/** Pill-shaped call to action: metallic gold fill, or a gold outline for secondary actions. */
export function GoldButton({
  children,
  font = "sans",
  size = "md",
  variant = "solid",
  withArrow = false,
  wide = false,
  className,
  ...linkProps
}: GoldButtonProps) {
  return (
    <Link
      {...linkProps}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap",
        "transition-[background-position,background-color,color,transform,box-shadow] duration-500 ease-soft",
        "hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold active:translate-y-0",
        variantClasses[variant],
        sizeClasses[size],
        fontClasses[font],
        wide && "sm:min-w-[335px]",
        className,
      )}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowRightIcon className="size-[1.15em] transition-transform duration-300 ease-soft group-hover:translate-x-1" />
      )}
    </Link>
  );
}
