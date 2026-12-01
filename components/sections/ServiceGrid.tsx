import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { filled } from "@/lib/content";
import type { FeatureItem, SectionIntro } from "@/types/content";

type ServiceGridProps = {
  /** Prefix for the heading id, unique per page. */
  id: string;
  intro: SectionIntro;
  items: FeatureItem[];
  tone?: "white" | "surface";
};

const ServiceGrid = ({
  id,
  intro,
  items,
  tone = "white",
}: ServiceGridProps) => {
  const visible = filled(items);
  if (visible.length === 0) return null;

  const titleId = `${id}-title`;

  return (
    <Section id={id} labelledBy={titleId} tone={tone}>
      <SectionHeader id={titleId} intro={intro} />

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <Card
            key={item.title}
            as="li"
            tone={tone === "surface" ? "white" : "surface"}
          >
            <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon name={item.icon} className="size-5" />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-navy">
              {item.title}
            </h3>
            <p className="mt-2 leading-relaxed text-navy/75">
              {item.description}
            </p>
          </Card>
        ))}
      </ul>
    </Section>
  );
};

export default ServiceGrid;
