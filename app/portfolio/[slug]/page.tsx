import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Section from "@/components/layout/Section";
import CaseStudyCard from "@/components/sections/CaseStudyCard";
import DetailList from "@/components/sections/DetailList";
import PageHeader from "@/components/sections/PageHeader";
import SectionHeader from "@/components/sections/SectionHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import {
  caseStudies,
  caseStudyCta,
  caseStudyLabels,
  portfolioCrumb,
  portfolioPage,
} from "@/content/portfolio";
import { homeCrumb } from "@/content/site";
import { filled, filledOr, isFilled, resolveCta } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

// No `dynamicParams = false`: it's rejected while cacheComponents is on.
// Every slug is prerendered below; unknown slugs hit notFound().
export const generateStaticParams = () => {
  return caseStudies.map((study) => ({ slug: study.slug }));
};

const getStudy = (slug: string) => {
  return caseStudies.find((study) => study.slug === slug);
};

export const generateMetadata = async ({
  params,
}: PageProps<"/portfolio/[slug]">) => {
  const { slug } = await params;
  const study = getStudy(slug);
  if (!study) return {};

  return buildPageMetadata({
    title: study.title,
    description: study.metaDescription,
    path: `/portfolio/${study.slug}`,
  });
};

const h2Class = "text-2xl font-bold tracking-tight text-navy";

const CaseStudyPage = async ({ params }: PageProps<"/portfolio/[slug]">) => {
  const { slug } = await params;
  const study = getStudy(slug);
  if (!study) notFound();

  const labels = caseStudyLabels;
  const path = `/portfolio/${study.slug}`;
  const context = filled(study.context);
  const approach = filled(study.approach);
  const outcome = filled(study.outcome);
  const stack = filled(study.stack);
  const tags = filled(study.tags);
  const cta = resolveCta(caseStudyCta.cta);
  const others = caseStudies.filter((item) => item.slug !== study.slug);

  return (
    <>
      <PageHeader
        intro={{
          eyebrow: filledOr(study.label, labels.defaultEyebrow),
          title: study.title,
          intro: study.summary,
        }}
        breadcrumbs={[
          homeCrumb,
          portfolioCrumb,
          { label: study.title, href: path },
        ]}
      />

      <Section labelledBy="case-study-overview">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <article className="flex flex-col gap-12 lg:col-span-8">
            {context.length > 0 && (
              <section aria-labelledby="context">
                <h2 id="context" className={h2Class}>
                  {labels.context}
                </h2>
                <div className="mt-4 flex flex-col gap-4 text-lg leading-relaxed text-navy/80">
                  {context.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            {isFilled(study.problem) && (
              <section
                aria-labelledby="challenge"
                className="rounded-r-xl border-l-4 border-primary bg-primary/5 p-6"
              >
                <h2 id="challenge" className={h2Class}>
                  {labels.challenge}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-navy/80">
                  {study.problem}
                </p>
              </section>
            )}

            {approach.length > 0 && (
              <DetailList
                id="approach"
                as="h2"
                headingClassName={h2Class}
                title={labels.approach}
                items={approach}
              />
            )}

            {outcome.length > 0 && (
              <DetailList
                id="result"
                as="h2"
                headingClassName={h2Class}
                title={labels.result}
                items={outcome}
                marker="outcome"
              />
            )}

            {stack.length > 0 && (
              <section aria-labelledby="stack">
                <h2 id="stack" className={h2Class}>
                  {labels.stack}
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {stack.map((tool) => (
                    <li key={tool}>
                      <Badge tone="neutral" className="text-sm">
                        {tool}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>

          <aside className="flex flex-col gap-6 lg:col-span-4">
            <Card tone="surface" className="lg:sticky lg:top-24">
              <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon name={study.icon} className="size-5" />
              </span>
              <h2
                id="case-study-overview"
                className="mt-5 text-lg font-semibold text-navy"
              >
                {labels.atAGlance}
              </h2>

              {tags.length > 0 && (
                <ul
                  aria-label={labels.tags}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {tags.map((tag) => (
                    <li key={tag}>
                      <Badge tone="primary">{tag}</Badge>
                    </li>
                  ))}
                </ul>
              )}

              {isFilled(study.deliveredVia) && (
                <p className="mt-5 text-sm text-navy/70">
                  {study.deliveredVia}
                </p>
              )}

              <div className="mt-6 border-t border-navy/10 pt-6">
                <p className="font-semibold text-navy">{caseStudyCta.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-navy/75">
                  {caseStudyCta.description}
                </p>
                <Button
                  href={cta.href}
                  external={cta.external}
                  variant={cta.variant ?? "primary"}
                  className="mt-5 w-full"
                >
                  {cta.label}
                </Button>
                <Button
                  href={portfolioCrumb.href}
                  variant="ghost"
                  size="sm"
                  className="mt-3 w-full"
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  {labels.back}
                </Button>
              </div>
            </Card>
          </aside>
        </div>
      </Section>

      {others.length > 0 && (
        <Section labelledBy="more-case-studies" tone="surface">
          <SectionHeader
            id="more-case-studies"
            intro={portfolioPage.moreIntro}
          />
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {others.map((item) => (
              <CaseStudyCard key={item.slug} study={item} labels={labels} />
            ))}
          </ul>
        </Section>
      )}
    </>
  );
};

export default CaseStudyPage;
