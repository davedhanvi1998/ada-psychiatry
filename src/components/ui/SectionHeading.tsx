import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  id?: string;
  className?: string;
}

/** Serif section heading shared by every content section. */
export function SectionHeading({
  children,
  as: Tag = "h2",
  align = "center",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <Tag id={id} className={cn("heading-section", align === "center" && "text-center", className)}>
      {children}
    </Tag>
  );
}
