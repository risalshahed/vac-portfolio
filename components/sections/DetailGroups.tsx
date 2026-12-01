import Section from "@/components/layout/Section";
import DetailList from "@/components/sections/DetailList";
import SectionHeader from "@/components/sections/SectionHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { filled, resolveCta } from "@/lib/content";
import type { DetailGroupsContent } from "@/types/content";

type DetailGroupsProps = {
  id: string;
  content: DetailGroupsContent;
  tone?: "white" | "surface";
};

/** Section heading plus a grid of cards, each holding one bullet list. */
const DetailGroups = ({ id, content, tone = "white" }: DetailGroupsProps) => {
  const groups = filled(content.groups);
  if (groups.length === 0) return null;

  const titleId = `${id}-title`;
  const cta = content.cta && resolveCta(content.cta);

  return (
    <Section id={id} labelledBy={titleId} tone={tone}>
      <SectionHeader id={titleId} intro={content.intro} />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {groups.map((group, index) => (
          <Card key={group.title} tone={tone === "white" ? "surface" : "white"}>
            <DetailList
              id={`${id}-group-${index}`}
              title={group.title}
              items={group.items}
              marker={group.marker}
            />
          </Card>
        ))}
      </div>

      {cta && (
        <Button
          href={cta.href}
          external={cta.external}
          variant={cta.variant ?? "secondary"}
          className="mt-8"
        >
          {cta.label}
        </Button>
      )}
    </Section>
  );
};

export default DetailGroups;
