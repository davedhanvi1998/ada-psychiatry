import type { Thing, WithContext } from "schema-dts";

/** Renders schema.org structured data. `<` is escaped so content can't close the script tag. */
export function JsonLd<T extends Thing>({ data }: { data: WithContext<T> }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
