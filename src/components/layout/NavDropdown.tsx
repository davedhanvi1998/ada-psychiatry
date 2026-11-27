"use client";

import { useId, useState, type MouseEvent } from "react";
import Link from "next/link";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import type { NavItem } from "@/types/content";
import { ChevronDownIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

const navLinkClass =
  "relative flex items-center gap-1.5 py-2 font-sans text-sm font-normal text-white transition-colors hover:text-gold-light after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold-light after:transition-transform after:duration-300 hover:after:scale-x-100";

/** Desktop nav entry: a plain link, or an MUI Menu dropdown when it has children. */
export function NavDropdown({ item }: { item: NavItem }) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const menuId = useId();
  const buttonId = `${menuId}-button`;
  const open = Boolean(anchorEl);

  if (!item.children?.length) {
    return (
      <Link href={item.href} className={navLinkClass}>
        {item.label}
      </Link>
    );
  }

  const handleOpen = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <button
        id={buttonId}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={handleOpen}
        className={cn(navLinkClass, "cursor-pointer")}
      >
        {item.label}
        <ChevronDownIcon
          className={cn("size-[22px] transition-transform duration-300", open && "rotate-180")}
        />
      </button>
      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        disableScrollLock
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{
          list: { "aria-labelledby": buttonId },
          paper: {
            sx: {
              mt: 1.5,
              minWidth: 220,
              bgcolor: "var(--color-ink)",
              color: "common.white",
              border: "1px solid color-mix(in srgb, var(--color-gold-light) 35%, transparent)",
              borderRadius: 3,
            },
          },
        }}
      >
        {item.children.map((child) => (
          <MenuItem
            key={child.label}
            component={Link}
            href={child.href}
            onClick={handleClose}
            sx={{
              fontSize: 15,
              py: 1.25,
              transition: "color .2s, background-color .2s",
              "&:hover": {
                color: "var(--color-gold-light)",
                bgcolor: "color-mix(in srgb, var(--color-gold-light) 8%, transparent)",
              },
            }}
          >
            {child.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
