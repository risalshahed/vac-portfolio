import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import Icon from "@/components/ui/Icon";
import { filled } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { PlansAtAGlance as PlansAtAGlanceContent } from "@/types/content";

type PlansAtAGlanceProps = {
  id: string;
  content: PlansAtAGlanceContent;
  tone?: "white" | "surface";
};

// One row per plan. Real <table> from lg up; one card per plan on smaller screens.
const PlansAtAGlance = ({
  id,
  content,
  tone = "surface",
}: PlansAtAGlanceProps) => {
  const rows = filled(content.rows);
  if (rows.length === 0) return null;

  const titleId = `${id}-title`;
  const cardTone = tone === "surface" ? "bg-white" : "bg-surface";

  return (
    <Section id={id} labelledBy={titleId} tone={tone}>
      <SectionHeader id={titleId} intro={content.intro} />

      {/* Phones and tablets */}
      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:hidden">
        {rows.map((row) => (
          <li
            key={row.plan}
            className={cn("rounded-xl border border-navy/10 p-5", cardTone)}
          >
            <p className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="text-lg font-semibold text-navy">
                {row.plan}
              </span>
              <span className="font-semibold text-primary-dark">
                {row.rate}
              </span>
            </p>
            <dl className="mt-4 flex flex-col gap-3 border-t border-navy/10 pt-4">
              {content.columns.map((column, index) => (
                <div key={column.label}>
                  <dt className="flex items-center gap-2 text-xs font-semibold tracking-wide text-navy uppercase">
                    <Icon
                      name={column.icon}
                      className="size-4 shrink-0 text-primary"
                    />
                    {column.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-navy/80">
                    {row.values[index]}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      {/* Desktop */}
      <div
        className={cn(
          "mt-10 hidden overflow-hidden rounded-xl border border-navy/10 lg:block",
          cardTone,
        )}
      >
        <table className="w-full table-fixed text-left">
          <caption className="sr-only">{content.intro.title}</caption>
          <thead>
            <tr className="border-b border-navy/10 text-sm text-navy">
              <th scope="col" className="w-1/5 p-5 font-semibold">
                {content.planLabel}
              </th>
              {content.columns.map((column) => (
                <th
                  key={column.label}
                  scope="col"
                  className="p-5 font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <Icon
                      name={column.icon}
                      className="size-5 shrink-0 text-primary"
                    />
                    {column.label}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/10">
            {rows.map((row) => (
              <tr key={row.plan}>
                <th scope="row" className="p-5 align-top">
                  <span className="block font-semibold text-navy">
                    {row.plan}
                  </span>
                  <span className="mt-1 block font-semibold text-primary-dark">
                    {row.rate}
                  </span>
                </th>
                {row.values.map((value, index) => (
                  <td
                    key={content.columns[index]?.label ?? index}
                    className="p-5 align-top text-sm leading-relaxed text-navy/80"
                  >
                    {value}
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

export default PlansAtAGlance;
