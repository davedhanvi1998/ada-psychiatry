import type { ConditionPageContent } from "@/types/content";
import { adhd } from "./adhd";
import { isConditionSlug, type ConditionSlug } from "./slugs";

export { conditionSlugs } from "./slugs";

const conditionPages: Record<ConditionSlug, ConditionPageContent> = { adhd };

export function getConditionPage(slug: string): ConditionPageContent | undefined {
  return isConditionSlug(slug) ? conditionPages[slug] : undefined;
}
