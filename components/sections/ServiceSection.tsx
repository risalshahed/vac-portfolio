import type { ComponentProps } from "react";
import Section from "@/components/layout/Section";
import DetailList from "@/components/sections/DetailList";
import SectionHeader from "@/components/sections/SectionHeader";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { filled, isFilled } from "@/lib/content";
import type { Service } from "@/types/content";

type ServiceSectionProps = {
  /** Already passed through filled(). */
  service: Service;
  labels: { included: string; escalated: string; outcomes: string };
  tone?: "white" | "surface";
};

type ListBlock = {
  key: string;
  title: string;
  items: string[];
  marker?: ComponentProps<typeof DetailList>["marker"];
};

const ServiceSection = ({
  service,
  labels,
  tone = "white",
}: ServiceSectionProps) => {
  const { id } = service;
  const titleId = `${id}-title`;
  const lists: ListBlock[] = [
    { key: "included", title: labels.included, items: service.included },
    {
      key: "escalated",
      title: labels.escalated,
      items: service.escalatedToYou,
      marker: "escalate",
    },
    {
      key: "outcomes",
      title: labels.outcomes,
      items: service.outcomes,
      marker: "outcome",
    },
  ];
  // Drop empty blocks here so no blank card is rendered.
  const visible = lists.filter(
    (list) => isFilled(list.title) && filled(list.items).length > 0,
  );

  return (
    // scroll-mt-32 clears the sticky header plus the in-page nav
    <Section id={id} labelledBy={titleId} tone={tone} className="scroll-mt-32">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon name={service.icon} className="size-6" />
        </span>
        <SectionHeader
          id={titleId}
          intro={{ title: service.title, intro: service.summary }}
          className="max-w-3xl"
        />
      </div>

      {visible.length > 0 && (
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {visible.map((list) => (
            <Card
              key={list.key}
              as="li"
              tone={tone === "white" ? "surface" : "white"}
            >
              <DetailList
                id={`${id}-${list.key}`}
                title={list.title}
                items={list.items}
                marker={list.marker}
              />
            </Card>
          ))}
        </ul>
      )}

      {isFilled(service.note) && (
        <p className="mt-6 text-sm text-navy/70">{service.note}</p>
      )}
    </Section>
  );
};

export default ServiceSection;
