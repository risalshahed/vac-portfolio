import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { filled, isFilled, resolveCta } from "@/lib/content";
import type { Cta, IndustryExample, SectionIntro } from "@/types/content";

type IndustryGridProps = {
  id: string;
  intro: SectionIntro;
  items: IndustryExample[];
  closing: { title: string; description: string; cta: Cta };
  tone?: "white" | "surface";
};

const IndustryGrid = ({
  id,
  intro,
  items,
  closing,
  tone = "white",
}: IndustryGridProps) => {
  const visible = filled(items);
  if (visible.length === 0) return null;

  const titleId = `${id}-title`;
  const cardTone = tone === "white" ? "surface" : "white";
  const cta = resolveCta(closing.cta);

  return (
    // scroll-mt-32 clears the sticky header plus the in-page nav
    <Section id={id} labelledBy={titleId} tone={tone} className="scroll-mt-32">
      <SectionHeader id={titleId} intro={intro} />

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <Card
            key={item.name}
            as="li"
            tone={cardTone}
            className="flex flex-col"
          >
            <div className="flex items-start gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon name={item.icon} className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-navy">{item.name}</h3>
                {isFilled(item.examples) && (
                  <p className="mt-1 text-sm leading-relaxed text-navy/70">
                    {item.examples}
                  </p>
                )}
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-navy/80">{item.work}</p>
            {isFilled(item.note) && (
              <p className="mt-3 text-sm font-medium text-primary-dark">
                {item.note}
              </p>
            )}
          </Card>
        ))}
      </ul>

      <div className="mt-10 flex flex-col items-start gap-6 rounded-xl border border-dashed border-navy/20 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h3 className="text-xl font-semibold text-navy">{closing.title}</h3>
          <p className="mt-2 leading-relaxed text-navy/75">
            {closing.description}
          </p>
        </div>
        <Button
          href={cta.href}
          external={cta.external}
          variant={cta.variant ?? "primary"}
        >
          {cta.label}
        </Button>
      </div>
    </Section>
  );
};

export default IndustryGrid;
