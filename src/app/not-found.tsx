import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { GoldButton } from "@/components/ui/GoldButton";
import { routes } from "@/lib/routes";

/* Next.js adds `noindex` to not-found responses automatically. */
export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <SiteChrome>
      <main id="main" className="bg-cream px-5 py-24 text-center md:py-32">
        <p className="font-serif text-7xl font-bold text-gold md:text-8xl">404</p>
        <h1 className="mt-4 heading-section">We couldn’t find that page</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink/75">
          The page may have moved, or the link may be out of date.
        </p>
        <GoldButton href={routes.home} withArrow className="mt-10 font-semibold">
          Back to home
        </GoldButton>
      </main>
    </SiteChrome>
  );
}
