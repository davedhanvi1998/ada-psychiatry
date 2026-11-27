import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { conditionSlugs } from "@/content/conditions";
import { routes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [routes.home, routes.mentalHealth, ...conditionSlugs.map(routes.condition)];

  return paths.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority: path === routes.home ? 1 : 0.8,
  }));
}
