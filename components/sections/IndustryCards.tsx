import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { filled } from "@/lib/content";
import type { IndustryCardItem, SectionIntro } from "@/types/content";

type IndustryCardsProps = {
  intro: SectionIntro;
  items: IndustryCardItem[];
  labels: { learnMore: string };
};

// The ::after overlay stretches the link over the whole card.
const stretchedLink =
  "inline-flex items-center gap-1.5 rounded font-semibold text-primary-dark after:absolute after:inset-0 after:rounded-xl hover:text-primary-darker";

const IndustryCards = ({ intro, items, labels }: IndustryCardsProps) => {
  const visible = filled(items);
  if (visible.length === 0) return null;

  return (
    <Section labelledBy="industries-title">
      <SectionHeader id="industries-title" intro={intro} />

      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {visible.map((item) => (
          <Card key={item.id} as="li" interactive className="flex flex-col">
            <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon name={item.icon} className="size-5" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-navy">
              {item.name}
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-navy/75">
              {item.summary}
            </p>
            <p className="mt-6">
              <Link href={item.href} className={stretchedLink}>
                {labels.learnMore}
                <span className="sr-only">: {item.name}</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </p>
          </Card>
        ))}
      </ul>
    </Section>
  );
};

export default IndustryCards;
