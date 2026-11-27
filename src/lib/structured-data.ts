import type { BreadcrumbList, MedicalClinic, MedicalWebPage, WithContext } from "schema-dts";
import { absoluteUrl, ogImage, siteConfig } from "@/config/site";
import { businessHours, contactInfo } from "@/content/site";

const clinicId = absoluteUrl("/#clinic");

export function clinicSchema(): WithContext<MedicalClinic> {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": clinicId,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl(ogImage.url),
    telephone: `+1-${contactInfo.phone}`,
    medicalSpecialty: "Psychiatric",
    address: {
      "@type": "PostalAddress",
      streetAddress: contactInfo.street,
      addressLocality: contactInfo.city,
      addressRegion: contactInfo.regionCode,
      postalCode: contactInfo.postalCode,
      addressCountry: "US",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: businessHours.schema.days,
      opens: businessHours.schema.opens,
      closes: businessHours.schema.closes,
    },
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function conditionPageSchema(options: {
  name: string;
  description: string;
  path: string;
}): WithContext<MedicalWebPage> {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: options.name,
    description: options.description,
    url: absoluteUrl(options.path),
    about: { "@type": "MedicalCondition", name: options.name },
    publisher: { "@id": clinicId },
  };
}
