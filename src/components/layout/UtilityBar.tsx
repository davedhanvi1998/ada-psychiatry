import Link from "next/link";
import { utilityLinks } from "@/content/site";

/** Slim bar above the header with secondary links (condition pages). */
export function UtilityBar() {
  return (
    <div className="bg-cream">
      <nav
        aria-label="Utility"
        className="mx-auto flex h-[41px] max-w-[1440px] items-center justify-end px-4 md:px-8 xl:px-10"
      >
        <ul className="flex items-center gap-7 text-sm font-medium">
          {utilityLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="transition-colors duration-300 hover:text-gold">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
