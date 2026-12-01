import Section from "@/components/layout/Section";
import DetailList from "@/components/sections/DetailList";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { isFilled, resolveCta } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { PricingPlan } from "@/types/content";

type PricingTableProps = {
  id: string;
  /** Visually hidden h2 for the plan grid. */
  title: string;
  /** Already passed through filled(). */
  plans: PricingPlan[];
  labels: { features: string };
};

const PricingTable = ({ id, title, plans, labels }: PricingTableProps) => {
  if (plans.length === 0) return null;

  const titleId = `${id}-title`;

  return (
    <Section id={id} labelledBy={titleId}>
      <h2 id={titleId} className="sr-only">
        {title}
      </h2>

      {/* Two columns keep Support Desk and Dedicated Seat side by side. */}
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
    </Section>
  );
};

export default PricingTable;
