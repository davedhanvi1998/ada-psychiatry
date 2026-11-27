import type { ReactNode } from "react";
import { SiteChrome } from "@/components/layout/SiteChrome";

export default function ConditionLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <SiteChrome utilityBar>{children}</SiteChrome>;
}
