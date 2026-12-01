import Section from "@/components/layout/Section";
import CaseStudyCard from "@/components/sections/CaseStudyCard";
import CtaBanner from "@/components/sections/CtaBanner";
import PageHeader from "@/components/sections/PageHeader";
import {
  caseStudies,
  caseStudyLabels,
  portfolioCta,
  portfolioPage,
} from "@/content/portfolio";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata(portfolioPage.meta);

const Portfolio = () => {
  // Featured study leads; the rest keep their content order.
  const studies = [...caseStudies].sort(
    (a, b) => Number(b.featured === true) - Number(a.featured === true),
  );

  return (
    <>
      <PageHeader
        intro={portfolioPage.heading}
        breadcrumbs={portfolioPage.breadcrumbs}
      />

      <Section labelledBy="case-studies-title">
        <h2 id="case-studies-title" className="sr-only">
          {portfolioPage.listTitle}
        </h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {studies.map((study) => (
            <CaseStudyCard
              key={study.slug}
              study={study}
              labels={caseStudyLabels}
              featured={study.featured === true}
            />
          ))}
        </ul>
      </Section>

      <CtaBanner id="get-started" content={portfolioCta} />
    </>
  );
};

export default Portfolio;
