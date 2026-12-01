import CtaBanner from "@/components/sections/CtaBanner";
import InPageNav from "@/components/sections/InPageNav";
import IndustrySection from "@/components/sections/IndustrySection";
import PageHeader from "@/components/sections/PageHeader";
import {
  industries,
  industriesCta,
  industriesPage,
  industryLabels,
} from "@/content/industries";
import { filled } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata(industriesPage.meta);

const Industries = () => {
  // Same filter as the home IndustryCards, so every card's #anchor exists here.
  const items = filled(industries);

  return (
    <>
      <PageHeader
        intro={industriesPage.heading}
        breadcrumbs={industriesPage.breadcrumbs}
      />
      <InPageNav
        label={industryLabels.navLabel}
        links={items.map((industry) => ({
          label: industry.shortName,
          href: `#${industry.id}`,
        }))}
      />
      {items.map((industry, index) => (
        <IndustrySection
          key={industry.id}
          industry={industry}
          labels={industryLabels}
          tone={index % 2 === 0 ? "white" : "surface"}
        />
      ))}
      <CtaBanner id="get-started" content={industriesCta} />
    </>
  );
};

export default Industries;
