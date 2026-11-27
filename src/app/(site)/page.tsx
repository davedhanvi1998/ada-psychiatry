import { siteConfig } from "@/config/site";
import { homeFaq, homeSeo } from "@/content/home";
import { createPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { HomeHero } from "@/components/sections/home/hero/HomeHero";
import { FounderSection } from "@/components/sections/home/FounderSection";
import { TreatmentFocus } from "@/components/sections/home/TreatmentFocus";
import { QuoteBanner } from "@/components/sections/home/QuoteBanner";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
import { Testimonials } from "@/components/sections/home/testimonials/Testimonials";
import { GettingStarted } from "@/components/sections/home/GettingStarted";
import { ServiceStates } from "@/components/sections/home/ServiceStates";
import { FaqSection } from "@/components/sections/shared/FaqSection";

export const metadata = createPageMetadata({
  title: siteConfig.title,
  description: homeSeo.description,
  path: routes.home,
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <main id="main">
      {/* The carousel headline changes per slide, so the page keeps one stable h1. */}
      <h1 className="sr-only">{siteConfig.title}</h1>
      <HomeHero />
      <FounderSection />
      <TreatmentFocus />
      <QuoteBanner />
      <ServicesSection />
      <WhyChooseUs />
      <Testimonials />
      <GettingStarted />
      <ServiceStates />
      <FaqSection content={homeFaq} />
    </main>
  );
}
