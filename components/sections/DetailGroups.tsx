import Section from "@/components/layout/Section";
import DetailList from "@/components/sections/DetailList";
import SectionHeader from "@/components/sections/SectionHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { filled, isFilled, resolveCta } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { DetailGroupsContent } from "@/types/content";

type DetailGroupsProps = {
  id: string;
  content: DetailGroupsContent;
  tone?: "white" | "surface";
  className?: string;
};

/** Section heading plus a grid of cards, each holding one bullet list. */
const DetailGroups = ({
  id,
  content,
  tone = "white",
  className,
}: DetailGroupsProps) => {
  const groups = filled(content.groups);
  if (groups.length === 0) return null;

  const titleId = `${id}-title`;
  const cta = content.cta && resolveCta(content.cta);

  return (
    <Section id={id} labelledBy={titleId} tone={tone} className={className}>
      <SectionHeader id={titleId} intro={content.intro} />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {groups.map((group, index) => (
          <Card key={group.title} tone={tone === "white" ? "surface" : "white"}>
            <DetailList
              id={`${id}-group-${index}`}
              title={group.title}
              intro={group.intro}
              items={group.items}
              marker={group.marker}
            />
            {isFilled(group.note) && (
              <p className="mt-5 border-t border-navy/10 pt-4 text-sm leading-relaxed text-navy/70">
                {group.note}
              </p>
            )}
          </Card>
        ))}
      </div>

      {isFilled(content.note) && (
        <p
          className={cn(
            "mt-8 rounded-xl border border-navy/10 p-5 text-sm leading-relaxed text-navy/80",
            tone === "surface" ? "bg-white" : "bg-surface",
          )}
        >
          {content.note}
        </p>
      )}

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
