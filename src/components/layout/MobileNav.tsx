"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { MenuIcon } from "@/components/ui/icons";

/* The drawer (MUI Drawer + Collapse) is only downloaded once the menu is first opened. */
const MobileNavPanel = dynamic(() => import("./MobileNavPanel").then((mod) => mod.MobileNavPanel), {
  ssr: false,
});

const PANEL_ID = "mobile-menu";

/** Hamburger button for mobile and tablet; opens the navigation drawer. */
export function MobileNav() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const open = openOnPath === pathname;
  const [requested, setRequested] = useState(false);

  const openMenu = () => {
    setRequested(true);
    setOpenOnPath(pathname);
  };

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={openMenu}
        className="-mr-2 grid size-12 cursor-pointer place-items-center rounded-full text-white transition-colors hover:text-gold-light focus-visible:outline-2 focus-visible:outline-gold lg:hidden"
      >
        <MenuIcon className="size-9" />
      </button>

      {requested && (
        <MobileNavPanel id={PANEL_ID} open={open} onClose={() => setOpenOnPath(null)} />
      )}
    </>
  );
}
