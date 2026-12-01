import Section from "@/components/layout/Section";
import CtaBanner from "@/components/sections/CtaBanner";
import DetailList from "@/components/sections/DetailList";
import Faq from "@/components/sections/Faq";
import PageHeader from "@/components/sections/PageHeader";
import PlanComparison from "@/components/sections/PlanComparison";
import PricingTable from "@/components/sections/PricingTable";
import JsonLd from "@/components/seo/JsonLd";
import { pricingFaq } from "@/content/faq";
import { planComparison, pricingPage, pricingPlans } from "@/content/pricing";
import { filled } from "@/lib/content";
import { buildFaqPageJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata(pricingPage.meta);

const Pricing = () => {
  const plans = filled(pricingPlans);
  const faqItems = filled(pricingFaq);

  return (
    <>
      <PageHeader
        intro={pricingPage.heading}
        breadcrumbs={pricingPage.breadcrumbs}
      />

      <PricingTable
        id="plans"
        title={pricingPage.plansTitle}
        plans={plans}
        labels={pricingPage.planLabels}
      />

      <PlanComparison id="compare" content={planComparison} plans={plans} />

      <Section id="good-to-know" labelledBy="good-to-know-title" size="narrow">
        <DetailList
          id="good-to-know-title"
          as="h2"
          title={pricingPage.notesTitle}
          items={pricingPage.notes}
          headingClassName="text-2xl font-bold tracking-tight"
        />
      </Section>

      <Faq id="faq" intro={pricingPage.faqIntro} items={faqItems} />
      <CtaBanner id="get-started" content={pricingPage.cta} />
      {faqItems.length > 0 && <JsonLd data={buildFaqPageJsonLd(faqItems)} />}
    </>
  );
};

export default Pricing;
