import Section from "@/components/layout/Section";
import DetailList from "@/components/sections/DetailList";
import SectionHeader from "@/components/sections/SectionHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { isFilled, resolveCta } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { PricingPlan, SectionIntro } from "@/types/content";

type PricingTableProps = {
  id: string;
  /** Visually hidden h2 for the plan grid (used when there is no intro). */
  title: string;
  /** Visible heading block; replaces the hidden h2. */
  intro?: SectionIntro;
  /** Already passed through filled(). */
  plans: PricingPlan[];
  labels: { features: string };
  /** Note under the grid, e.g. "Rates are for labor only…". One paragraph per string. */
  footnote?: string | string[];
  tone?: "white" | "surface";
};

const PricingTable = ({
  id,
  title,
  intro,
  plans,
  labels,
  footnote,
  tone = "white",
}: PricingTableProps) => {
  if (plans.length === 0) return null;

  const titleId = `${id}-title`;
  const notes = (Array.isArray(footnote) ? footnote : [footnote]).filter(
    isFilled,
  );

  return (
    <Section id={id} labelledBy={titleId} tone={tone}>
      {intro ? (
        <SectionHeader id={titleId} intro={intro} className="mb-10" />
      ) : (
        <h2 id={titleId} className="sr-only">
          {title}
        </h2>
      )}

      {/* Two columns keep Shared VA and Dedicated VA side by side. */}
      <ul className="grid gap-6 md:grid-cols-2">
        {plans.map((plan) => {
          const cta = resolveCta(plan.cta);
          const nameId = `plan-${plan.id}`;

          return (
            <Card
              key={plan.id}
              as="li"
              className={cn(
                "flex flex-col",
                plan.highlighted && "border-2 border-primary",
              )}
            >
              <article
                aria-labelledby={nameId}
                className="flex flex-1 flex-col"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 id={nameId} className="text-xl font-semibold text-navy">
                    {plan.name}
                  </h3>
                  {isFilled(plan.tagline) && (
                    <Badge tone={plan.highlighted ? "navy" : "primary"}>
                      {plan.tagline}
                    </Badge>
                  )}
                </div>

                <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-4xl font-bold tracking-tight text-navy">
                    {plan.price}
                  </span>
                  {isFilled(plan.priceNote) && (
                    <span className="text-navy/70">{plan.priceNote}</span>
                  )}
                </p>
                {isFilled(plan.priceDetail) && (
                  <p className="mt-2 text-sm leading-relaxed text-navy/70">
                    {plan.priceDetail}
                  </p>
                )}

                <p className="mt-4 leading-relaxed text-navy/75">
                  {plan.description}
                </p>

                <DetailList
                  id={`${plan.id}-features`}
                  as="h4"
                  title={labels.features}
                  items={plan.features}
                  className="mt-6 border-t border-navy/10 pt-6"
                  headingClassName="text-base"
                />

                <div className="mt-auto pt-8">
                  <Button
                    href={cta.href}
                    external={cta.external}
                    variant={cta.variant ?? "secondary"}
                    className="w-full"
                  >
                    {cta.label}
                    <span className="sr-only">: {plan.name}</span>
                  </Button>
                </div>
              </article>
            </Card>
          );
        })}
      </ul>

      {notes.length > 0 && (
        <div
          className={cn(
            "mt-8 flex flex-col gap-2 rounded-xl border border-navy/10 p-5 text-sm leading-relaxed text-navy/80",
            tone === "surface" ? "bg-white" : "bg-surface",
          )}
        >
          {notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      )}
    </Section>
  );
};

export default PricingTable;
