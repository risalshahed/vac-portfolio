import CtaBanner from "@/components/sections/CtaBanner";
import DetailGroups from "@/components/sections/DetailGroups";
import Faq from "@/components/sections/Faq";
import PageHeader from "@/components/sections/PageHeader";
import PlanComparison from "@/components/sections/PlanComparison";
import PlansAtAGlance from "@/components/sections/PlansAtAGlance";
import PricingTable from "@/components/sections/PricingTable";
import TrustAndSecurity from "@/components/sections/TrustAndSecurity";
import JsonLd from "@/components/seo/JsonLd";
import { pricingFaq } from "@/content/faq";
import { trustItems } from "@/content/home";
import {
  carWashDesk,
  planComparison,
  planDetails,
  plansAtAGlance,
  pricingPage,
  pricingPlans,
  weekendDetails,
  weekendPlans,
} from "@/content/pricing";
import { filled } from "@/lib/content";
import { buildFaqPageJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata(pricingPage.meta);

const Pricing = () => {
  const plans = filled(pricingPlans);
  const weekend = filled(weekendPlans);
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
        footnote={[pricingPage.laborNote, pricingPage.additionalServicesNote]}
      />

      {/* Trust sits next to the plans so low rates read alongside how we protect quality. */}
      <TrustAndSecurity
        id="trust"
        intro={pricingPage.trustIntro}
        items={trustItems}
        tone="surface"
      />

      <PlansAtAGlance id="at-a-glance" content={plansAtAGlance} tone="white" />

      <PlanComparison id="compare" content={planComparison} plans={plans} />

      <PricingTable
        id="weekend"
        title={pricingPage.weekendIntro.title}
        intro={pricingPage.weekendIntro}
        plans={weekend}
        labels={pricingPage.planLabels}
      />
      <DetailGroups
        id="weekend-details"
        content={weekendDetails}
        tone="surface"
      />

      <DetailGroups id="whats-included" content={planDetails} />
      <DetailGroups id="car-wash-desk" content={carWashDesk} tone="surface" />

      <Faq
        id="faq"
        intro={pricingPage.faqIntro}
        items={faqItems}
        tone="white"
      />
      <CtaBanner id="get-started" content={pricingPage.cta} />
      {faqItems.length > 0 && <JsonLd data={buildFaqPageJsonLd(faqItems)} />}
    </>
  );
};

export default Pricing;
