import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { conditionSlugs, getConditionPage } from "@/content/conditions";
import { mentalHealthSeo } from "@/content/mental-health";
import { createPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { breadcrumbSchema, conditionPageSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConditionHero } from "@/components/sections/condition/ConditionHero";
import { ConditionOverview } from "@/components/sections/condition/ConditionOverview";
import { SymptomSections } from "@/components/sections/condition/SymptomSections";
import { ConditionDetails } from "@/components/sections/condition/ConditionDetails";
import { TreatmentBanner } from "@/components/sections/condition/TreatmentBanner";
import { QuoteCta } from "@/components/sections/condition/QuoteCta";
import { FaqSection } from "@/components/sections/shared/FaqSection";

/** Conditions with written content are prerendered; any other slug hits `notFound()` below. */
export function generateStaticParams() {
  return conditionSlugs.map((condition) => ({ condition }));
}

export async function generateMetadata({
  params,
}: PageProps<"/mental-health/[condition]">): Promise<Metadata> {
  const page = getConditionPage((await params).condition);
  if (!page) return {};

  return createPageMetadata({ ...page.seo, path: routes.condition(page.slug) });
}

export default async function ConditionPage({ params }: PageProps<"/mental-health/[condition]">) {
  const page = getConditionPage((await params).condition);
  if (!page) notFound();

  const path = routes.condition(page.slug);

  return (
    <main id="main">
      <ConditionHero content={page.hero} />
      <ConditionOverview content={page.overview} />
      <SymptomSections sections={page.symptomSections} />
      <ConditionDetails rows={page.details} label={`${page.name} causes and treatment`} />
      <TreatmentBanner content={page.banner} />
      <FaqSection content={page.faq} className="md:pt-[82px] md:pb-[100px]" />
      <QuoteCta quote={page.closing.quote} cta={page.closing.cta} />

      <JsonLd
        data={conditionPageSchema({ name: page.name, description: page.seo.description, path })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: routes.home },
          { name: mentalHealthSeo.title, path: routes.mentalHealth },
          { name: page.name, path },
        ])}
      />
    </main>
  );
}
