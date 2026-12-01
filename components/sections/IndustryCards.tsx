import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { uiText } from "@/content/site";
import { filled, isFilled } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { Industry, SectionIntro } from "@/types/content";

type IndustryCardsProps = {
  intro: SectionIntro;
  industries: Industry[];
  labels: { learnMore: string; experienceLabel: string };
  /** Page the sales-target cards link to, e.g. /industries. */
  basePath: string;
};

// The ::after overlay stretches the link over the whole card.
const stretchedLink =
  "inline-flex items-center gap-1.5 rounded font-semibold text-primary-dark after:absolute after:inset-0 after:rounded-xl hover:text-primary-darker";

const IndustryCards = ({
  intro,
  industries,
  labels,
  basePath,
}: IndustryCardsProps) => {
  const items = filled(industries);
  if (items.length === 0) return null;

  return (
    <Section labelledBy="industries-title">
      <SectionHeader id="industries-title" intro={intro} />

      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {items.map((industry) => {
          const experience = industry.isExperience === true;
          const badge = industry.label ?? labels.experienceLabel;

          return (
            <Card
              key={industry.id}
              as="li"
              interactive
              tone={experience ? "surface" : "white"}
              className={cn("flex flex-col", experience && "border-dashed")}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon name={industry.icon} className="size-5" />
                </span>
                {experience && isFilled(badge) && (
                  <Badge tone="neutral">{badge}</Badge>
                )}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-navy">
                {industry.name}
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-navy/75">
                {industry.summary}
              </p>
              <p className="mt-6">
                {experience ? (
                  <a
                    href={industry.cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={stretchedLink}
                  >
                    {industry.cta.label}
                    <ExternalLink aria-hidden="true" className="size-4" />
                    <span className="sr-only"> {uiText.opensInNewTab}</span>
                  </a>
                ) : (
                  <Link
                    href={`${basePath}#${industry.id}`}
                    className={stretchedLink}
                  >
                    {labels.learnMore}
                    <span className="sr-only">: {industry.name}</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                )}
              </p>
            </Card>
          );
        })}
      </ul>
    </Section>
  );
};

export default IndustryCards;
