import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { UtilityBar } from "./UtilityBar";

interface SiteChromeProps {
  children: ReactNode;
  /** Adds the "Contact Us | Patient Portal" bar above the header (condition pages). */
  utilityBar?: boolean;
}

/** Header and footer around a page. */
export function SiteChrome({ children, utilityBar = false }: SiteChromeProps) {
  return (
    <>
      {utilityBar && <UtilityBar />}
      <Header />
      {children}
      <Footer />
    </>
  );
}
