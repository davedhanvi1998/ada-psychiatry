import Image from "next/image";
import Link from "next/link";
import logoMark from "@/assets/images/brand/logo-mark.svg";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

interface LogoProps {
  className?: string;
  wordmarkClassName?: string;
  onClick?: () => void;
}

/** Gold "AP" seal and wordmark, linking home. */
export function Logo({ className, wordmarkClassName, onClick }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      onClick={onClick}
      className={cn("group flex items-center gap-3 md:gap-5", className)}
    >
      <Image
        src={logoMark}
        alt=""
        width={46}
        height={46}
        className="size-10 transition-transform duration-700 ease-soft group-hover:rotate-[360deg] md:size-[46px]"
      />
      <span
        className={cn(
          "font-sans text-base font-semibold tracking-[0.2em] whitespace-nowrap text-white md:text-lg",
          wordmarkClassName,
        )}
      >
        {siteConfig.name}
      </span>
    </Link>
  );
}
