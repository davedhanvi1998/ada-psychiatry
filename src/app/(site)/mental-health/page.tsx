import {
  mentalHealthConditions,
  mentalHealthCta,
  mentalHealthIntro,
  mentalHealthSeo,
  recentBlogs,
} from "@/content/mental-health";
import { createPageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { TreatmentIntro } from "@/components/sections/treatment/TreatmentIntro";
import { ConditionGrid } from "@/components/sections/treatment/ConditionGrid";
import { ConsultationCta } from "@/components/sections/treatment/ConsultationCta";
import { RecentBlogs } from "@/components/sections/treatment/RecentBlogs";

const path = "/mental-health";

export const metadata = createPageMetadata({ ...mentalHealthSeo, path });

export default function MentalHealthPage() {
  return (
    <main id="main">
      <TreatmentIntro content={mentalHealthIntro} />
      <ConditionGrid {...mentalHealthConditions} />
      <ConsultationCta content={mentalHealthCta} />
      <RecentBlogs posts={recentBlogs} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: mentalHealthSeo.title, path },
        ])}
      />
    </main>
  );
}
