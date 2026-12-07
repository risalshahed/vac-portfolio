import CtaBanner from "@/components/sections/CtaBanner";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import HowWeHandleSupport from "@/components/sections/HowWeHandleSupport";
import IndustryCards from "@/components/sections/IndustryCards";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ProofHighlight from "@/components/sections/ProofHighlight";
import ServiceGrid from "@/components/sections/ServiceGrid";
import TrustAndSecurity from "@/components/sections/TrustAndSecurity";
import JsonLd from "@/components/seo/JsonLd";
import { homeFaq } from "@/content/faq";
import {
  experienceHighlight,
  hero,
  homeCta,
  homeFaqIntro,
  homeMeta,
  industryCardLabels,
  plateIntro,
  plateItems,
  processIntro,
  processSteps,
  trustIntro,
  trustItems,
} from "@/content/home";
import { homeIndustryCards, industriesIntro } from "@/content/industries";
import { site } from "@/content/site";
import {
  defaultSupportTicketId,
  storePolicy,
  supportPlaybookIntro,
  supportPrinciples,
  supportShowcaseLabels,
  supportTickets,
} from "@/content/support-playbook";
import { filled } from "@/lib/content";
import { buildFaqPageJsonLd, buildPageMetadata } from "@/lib/seo";

// The layout's title template skips its own segment, so add the brand here.
export const metadata = buildPageMetadata({
  ...homeMeta,
  title: `${homeMeta.title} | ${site.name}`,
});

const Home = () => {
  const faqItems = filled(homeFaq);

  return (
    <>
      <Hero content={hero} />
      <IndustryCards
        intro={industriesIntro}
        items={homeIndustryCards}
        labels={industryCardLabels}
      />
      <ServiceGrid
        id="what-we-handle"
        intro={plateIntro}
        items={plateItems}
        tone="surface"
      />
      <ProcessSteps
        id="how-it-works"
        intro={processIntro}
        steps={processSteps}
        tone="white"
      />
      <ProofHighlight id="experience" content={experienceHighlight} />
      <TrustAndSecurity id="trust" intro={trustIntro} items={trustItems} />
      <HowWeHandleSupport
        id="how-we-handle-support"
        intro={supportPlaybookIntro}
        items={supportPrinciples}
        tickets={supportTickets}
        policy={storePolicy}
        labels={supportShowcaseLabels}
        defaultTicketId={defaultSupportTicketId}
        tone="surface"
      />
      {/* white keeps the surface/white alternation after the support section */}
      <Faq id="faq" intro={homeFaqIntro} items={faqItems} tone="white" />
      <CtaBanner id="get-started" content={homeCta} />
      {faqItems.length > 0 && <JsonLd data={buildFaqPageJsonLd(faqItems)} />}
    </>
  );
};

export default Home;
