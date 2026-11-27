import type { Metadata } from "next";
import { ogImage, siteConfig } from "@/config/site";

interface PageMetadataOptions {
  /** Page name; the root layout's title template appends the brand. */
  title: string;
  description: string;
  /** Path of the page, used for the canonical URL. */
  path: string;
  /** Use `title` as-is instead of applying the template (home page). */
  absoluteTitle?: boolean;
}

/**
 * Builds page metadata with matching canonical, Open Graph and Twitter fields.
 * The share image is set explicitly because a page-level `openGraph` object
 * replaces the one inherited from the root `opengraph-image` file.
 */
export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage] },
  };
}
