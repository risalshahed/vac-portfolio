import type { Thing, WithContext } from "schema-dts";
import { isTodo } from "@/lib/content";

type JsonLdProps = {
  data: WithContext<Thing> | WithContext<Thing>[];
};

// Safety net: drop any placeholder that slipped through the builders in lib/seo.ts.
const stripTodos = (_key: string, value: unknown) => {
  if (isTodo(value)) return undefined;
  if (Array.isArray(value)) {
    const kept = value.filter((item) => !isTodo(item));
    return kept.length > 0 ? kept : undefined;
  }
  return value;
};

const JsonLd = ({ data }: JsonLdProps) => {
  const json = JSON.stringify(data, stripTodos).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
};

export default JsonLd;
