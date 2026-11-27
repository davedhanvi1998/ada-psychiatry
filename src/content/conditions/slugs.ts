/** Conditions that have their own page. Kept free of imports so `proxy.ts` can use it. */
export const conditionSlugs = ["adhd"] as const;

export type ConditionSlug = (typeof conditionSlugs)[number];

export function isConditionSlug(value: string): value is ConditionSlug {
  return (conditionSlugs as readonly string[]).includes(value);
}
