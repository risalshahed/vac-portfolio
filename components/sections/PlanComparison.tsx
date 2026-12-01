import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import { filled, isFilled } from "@/lib/content";
import { cn } from "@/lib/utils";
import type {
  PlanComparison as PlanComparisonContent,
  PricingPlan,
} from "@/types/content";

type PlanComparisonProps = {
  id: string;
  content: PlanComparisonContent;
  /** Already filtered; columns whose plan is missing are dropped. */
  plans: PricingPlan[];
  tone?: "white" | "surface";
};

// Real <table> from md up; stacked rows with both plans side by side on phones.
const PlanComparison = ({
  id,
  content,
  plans,
  tone = "surface",
}: PlanComparisonProps) => {
  const columns = content.planIds
    .map((planId, index) => ({
      index,
      plan: plans.find((plan) => plan.id === planId),
    }))
    .filter(
      (column): column is { index: number; plan: PricingPlan } =>
        column.plan !== undefined,
    );
  const rows = filled(content.rows).map((row) => ({
    ...row,
    values: columns.map((column) => row.values[column.index] ?? ""),
  }));
  if (columns.length < 2 || rows.length === 0) return null;

  const titleId = `${id}-title`;
  const cardTone = tone === "surface" ? "bg-white" : "bg-surface";
  const cellTone = tone === "surface" ? "bg-surface" : "bg-white";

  const planHeading = (plan: PricingPlan) => (
    <span className="flex flex-col items-start gap-2">
      <span className="font-semibold text-navy">{plan.name}</span>
      {isFilled(plan.tagline) && (
        <Badge tone={plan.highlighted ? "navy" : "primary"}>{plan.tagline}</Badge>
      )}
    </span>
  );

  return (
    <Section id={id} labelledBy={titleId} tone={tone}>
      <SectionHeader id={titleId} intro={content.intro} />

      {/* Phones */}
      <dl className="mt-10 flex flex-col gap-4 md:hidden">
        {rows.map((row) => (
          <div
            key={row.label}
            className={cn("rounded-xl border border-navy/10 p-5", cardTone)}
          >
            <dt className="flex items-center gap-2 font-semibold text-navy">
              <Icon name={row.icon} className="size-5 shrink-0 text-primary" />
              {row.label}
            </dt>
            <dd className="mt-4 grid grid-cols-2 gap-3">
              {columns.map(({ plan }, index) => (
                <div
                  key={plan.id}
                  className={cn(
                    "rounded-lg p-3 text-sm leading-relaxed",
                    plan.highlighted
                      ? "bg-primary/10 text-navy"
                      : cn(cellTone, "text-navy/80"),
                  )}
                >
                  <span className="block text-xs font-semibold tracking-wide text-navy uppercase">
                    {plan.name}
                  </span>
                  <span className="mt-1 block">{row.values[index]}</span>
                </div>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      {/* Tablet and up */}
      <div
        className={cn(
          "mt-10 hidden overflow-hidden rounded-xl border border-navy/10 md:block",
          cardTone,
        )}
      >
        <table className="w-full table-fixed text-left">
          <caption className="sr-only">{content.intro.title}</caption>
          <thead>
            <tr className="border-b border-navy/10">
              <td className="w-1/4 p-6" />
              {columns.map(({ plan }) => (
                <th
                  key={plan.id}
                  scope="col"
                  className={cn(
                    "p-6 align-top",
                    plan.highlighted && "bg-primary/5",
                  )}
                >
                  {planHeading(plan)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/10">
            {rows.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="p-6 align-top text-sm font-semibold text-navy"
                >
                  <span className="flex items-start gap-2">
                    <Icon
                      name={row.icon}
                      className="mt-0.5 size-5 shrink-0 text-primary"
                    />
                    {row.label}
                  </span>
                </th>
                {columns.map(({ plan }, index) => (
                  <td
                    key={plan.id}
                    className={cn(
                      "p-6 align-top leading-relaxed text-navy/80",
                      plan.highlighted && "bg-primary/5 text-navy",
                    )}
                  >
                    {row.values[index]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
};

export default PlanComparison;
