/** Internal paths, so pages, metadata, the sitemap and breadcrumbs agree. */
export const routes = {
  home: "/",
  mentalHealth: "/mental-health",
  condition: (slug: string) => `/mental-health/${slug}`,
} as const;
