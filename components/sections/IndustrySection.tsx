import Section from "@/components/layout/Section";
import DetailList from "@/components/sections/DetailList";
import SectionHeader from "@/components/sections/SectionHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { isFilled, resolveCta } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { Industry } from "@/types/content";

type IndustrySectionProps = {
  /** Already passed through filled(). */
  industry: Industry;
  labels: { problem: string; weHandle: string; staysWithYou: string };
  tone?: "white" | "surface";
};

const IndustrySection = ({
  industry,
  labels,
  tone = "white",
}: IndustrySectionProps) => {
  const { id } = industry;
  const titleId = `${id}-title`;
  const experience = industry.isExperience === true;
  const primary = resolveCta(industry.cta);
  const secondary = industry.secondaryCta && resolveCta(industry.secondaryCta);

  return (
    // scroll-mt-32 clears the sticky header plus the in-page nav
    <Section id={id} labelledBy={titleId} tone={tone} className="scroll-mt-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="inline-flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon name={industry.icon} className="size-6" />
          </span>
          <SectionHeader
            id={titleId}
            intro={{
              eyebrow: industry.label,
              title: industry.name,
              intro: industry.summary,
            }}
            className="mt-5"
          />

          {isFilled(industry.problem) && (
            <div className="mt-8 rounded-r-xl border-l-4 border-primary bg-primary/5 p-5">
              <h3 className="text-sm font-semibold tracking-wide text-primary-dark uppercase">
                {labels.problem}
              </h3>
              <p className="mt-2 leading-relaxed text-navy/80">
                {industry.problem}
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button
              href={primary.href}
              external={primary.external}
              variant={primary.variant ?? "primary"}
            >
              {primary.label}
            </Button>
            {secondary && (
              <Button
                href={secondary.href}
                external={secondary.external}
                variant={secondary.variant ?? "secondary"}
              >
                {secondary.label}
              </Button>
            )}
          </div>

          {isFilled(industry.note) && (
            <p className="mt-4 text-sm text-navy/70">{industry.note}</p>
          )}
        </div>

        <Card
          tone={tone === "white" ? "surface" : "white"}
          className={cn(
            "flex flex-col gap-8 self-start lg:col-span-7",
            experience && "border-dashed",
          )}
        >
          <DetailList
            id={`${id}-handle`}
            title={labels.weHandle}
            items={industry.weHandle}
          />
          <DetailList
            id={`${id}-yours`}
            title={labels.staysWithYou}
            items={industry.staysWithYou}
            marker="escalate"
            className="border-t border-navy/10 pt-8"
          />
        </Card>
      </div>
    </Section>
  );
};

export default IndustrySection;
