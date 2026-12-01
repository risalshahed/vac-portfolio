import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { filled, isFilled } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/types/content";

type CaseStudyCardProps = {
  study: CaseStudy;
  labels: { result: string; readMore: string };
  /** Wider layout for the lead case study. */
  featured?: boolean;
  className?: string;
};

const CaseStudyCard = ({
  study,
  labels,
  featured = false,
  className,
}: CaseStudyCardProps) => {
  const tags = filled(study.tags);
  // Shown only once the founders confirm a real result.
  const [result] = filled(study.outcome);
  const titleId = `case-${study.slug}-title`;

  return (
    <Card
      as="li"
      interactive
      className={cn("flex flex-col", featured && "md:col-span-2", className)}
    >
      <article aria-labelledby={titleId} className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon name={study.icon} className="size-5" />
          </span>
          {isFilled(study.label) && <Badge tone="neutral">{study.label}</Badge>}
        </div>

        <h3
          id={titleId}
          className={cn(
            "mt-5 font-semibold text-balance text-navy",
            featured ? "text-2xl" : "text-xl",
          )}
        >
          {study.title}
        </h3>
        <p
          className={cn(
            "mt-3 leading-relaxed text-navy/75",
            featured && "max-w-3xl text-lg",
          )}
        >
          {study.summary}
        </p>

        {result && (
          <div className="mt-5 rounded-r-lg border-l-4 border-primary bg-primary/5 px-4 py-3">
            <p className="text-xs font-semibold tracking-wide text-primary-dark uppercase">
              {labels.result}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-navy/80">
              {result}
            </p>
          </div>
        )}

        {tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag}>
                <Badge tone="primary">{tag}</Badge>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-6">
          {isFilled(study.deliveredVia) && (
            <p className="mb-4 text-sm text-navy/70">{study.deliveredVia}</p>
          )}
          <Link
            href={`/portfolio/${study.slug}`}
            // ::after stretches the link over the whole card
            className="inline-flex items-center gap-1.5 rounded font-semibold text-primary-dark after:absolute after:inset-0 after:rounded-xl hover:text-primary-darker"
          >
            {labels.readMore}
            <span className="sr-only">: {study.title}</span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </article>
    </Card>
  );
};

export default CaseStudyCard;
