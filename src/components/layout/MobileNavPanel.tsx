"use client";

import { useState } from "react";
import Link from "next/link";
import Drawer from "@mui/material/Drawer";
import Collapse from "@mui/material/Collapse";
import { bookingLink, navItems } from "@/content/site";
import { GoldButton } from "@/components/ui/GoldButton";
import { ChevronDownIcon, CloseIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

interface MobileNavPanelProps {
  id: string;
  open: boolean;
  onClose: () => void;
}

const rowClass = "border-b border-white/10";
const linkClass = "transition-colors hover:text-gold-light";

/** Slide-in navigation drawer with collapsible sub-menus. */
export function MobileNavPanel({ id, open, onClose }: MobileNavPanelProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          id,
          role: "dialog",
          "aria-modal": true,
          "aria-label": "Site menu",
          sx: { width: "min(88vw, 360px)", bgcolor: "common.black", color: "common.white" },
        },
      }}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <Logo wordmarkClassName="md:text-base" onClick={onClose} />
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="grid size-10 cursor-pointer place-items-center rounded-full transition-colors hover:text-gold-light focus-visible:outline-2 focus-visible:outline-gold"
        >
          <CloseIcon className="size-6" />
        </button>
      </div>

      <nav aria-label="Mobile" className="flex flex-col px-5 py-4">
        {navItems.map((item) => {
          if (!item.children?.length) {
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={cn(rowClass, linkClass, "py-4 text-base font-medium")}
              >
                {item.label}
              </Link>
            );
          }

          const isExpanded = expanded === item.label;
          return (
            <div key={item.label} className={rowClass}>
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setExpanded(isExpanded ? null : item.label)}
                className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-base font-medium"
              >
                {item.label}
                <ChevronDownIcon
                  className={cn(
                    "size-6 transition-transform duration-300",
                    isExpanded && "rotate-180 text-gold-light",
                  )}
                />
              </button>
              <Collapse in={isExpanded}>
                <ul className="pb-3 pl-4">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <Link
                        href={child.href}
                        onClick={onClose}
                        className={cn(linkClass, "block py-2 text-[15px] text-white/75")}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Collapse>
            </div>
          );
        })}

        <GoldButton href={bookingLink.href} onClick={onClose} className="mt-8 w-full">
          {bookingLink.label}
        </GoldButton>
      </nav>
    </Drawer>
  );
}
