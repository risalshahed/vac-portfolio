import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import Icon from "@/components/ui/Icon";
import { filled } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { FeatureItem, SectionIntro } from "@/types/content";

type TrustAndSecurityProps = {
  id: string;
  intro: SectionIntro;
  items: FeatureItem[];
  tone?: "white" | "surface";
};

const TrustAndSecurity = ({
  id,
  intro,
  items,
  tone = "white",
}: TrustAndSecurityProps) => {
  const visible = filled(items);
  if (visible.length === 0) return null;

  const titleId = `${id}-title`;

  return (
    <Section id={id} labelledBy={titleId} tone={tone}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <SectionHeader
          id={titleId}
          intro={intro}
          className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
        />

        <ul
          className={cn(
            "divide-y divide-navy/10 rounded-xl border border-navy/10 lg:col-span-7",
            tone === "surface" && "bg-white",
          )}
        >
          {visible.map((item) => (
            <li key={item.title} className="flex gap-4 p-6">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon name={item.icon} className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold text-navy">{item.title}</h3>
                <p className="mt-1 leading-relaxed text-navy/75">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default TrustAndSecurity;
