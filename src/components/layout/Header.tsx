import { bookingLink, navItems } from "@/content/site";
import { GoldButton } from "@/components/ui/GoldButton";
import { Logo } from "@/components/ui/Logo";
import { MobileNav } from "./MobileNav";
import { NavDropdown } from "./NavDropdown";
import { StickyHeader } from "./StickyHeader";

/** Site header: logo, desktop navigation and the mobile menu trigger. */
export function Header() {
  return (
    <StickyHeader>
      <div className="mx-auto flex h-(--header-height) max-w-[1440px] items-center justify-between px-4 md:px-8 xl:px-10">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex xl:gap-[26px]">
          <ul className="flex items-center gap-5 xl:gap-[26px]">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavDropdown item={item} />
              </li>
            ))}
          </ul>
          <GoldButton href={bookingLink.href} size="sm" className="ml-3 h-[46px] px-[30px]">
            {bookingLink.label}
          </GoldButton>
        </nav>

        <MobileNav />
      </div>
    </StickyHeader>
  );
}
