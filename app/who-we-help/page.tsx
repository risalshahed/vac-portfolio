import CtaBanner from "@/components/sections/CtaBanner";
import InPageNav from "@/components/sections/InPageNav";
import IndustryGrid from "@/components/sections/IndustryGrid";
import IndustrySection from "@/components/sections/IndustrySection";
import PageHeader from "@/components/sections/PageHeader";
import {
  OTHER_INDUSTRIES_ID,
  industries,
  industriesCta,
  industriesPage,
  industryLabels,
  otherIndustries,
  otherIndustriesClosing,
  otherIndustriesIntro,
} from "@/content/industries";
import { filled } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata(industriesPage.meta);

const toneAt = (index: number) => (index % 2 === 0 ? "white" : "surface");

const WhoWeHelp = () => {
  // Same filter as the home cards, so every card's #anchor exists here.
  const items = filled(industries);
  const featured = items.filter((industry) => !industry.isExperience);
  const experience = items.filter((industry) => industry.isExperience);
  const showGrid = filled(otherIndustries).length > 0;
  // Featured specialties, then the grid, then "Our experience".
  const experienceOffset = featured.length + (showGrid ? 1 : 0);

  const navLinks = [
    ...featured.map((industry) => ({
      label: industry.shortName,
      href: `#${industry.id}`,
    })),
    ...(showGrid
      ? [
          {
            label: industryLabels.otherIndustriesNav,
            href: `#${OTHER_INDUSTRIES_ID}`,
          },
        ]
      : []),
    ...experience.map((industry) => ({
      label: industry.shortName,
      href: `#${industry.id}`,
    })),
  ];

  return (
    <>
      <PageHeader
        intro={industriesPage.heading}
        breadcrumbs={industriesPage.breadcrumbs}
      />
      <InPageNav label={industryLabels.navLabel} links={navLinks} />
      {featured.map((industry, index) => (
        <IndustrySection
          key={industry.id}
          industry={industry}
          labels={industryLabels}
          tone={toneAt(index)}
        />
      ))}
      <IndustryGrid
        id={OTHER_INDUSTRIES_ID}
        intro={otherIndustriesIntro}
        items={otherIndustries}
        closing={otherIndustriesClosing}
        tone={toneAt(featured.length)}
      />
      {experience.map((industry, index) => (
        <IndustrySection
          key={industry.id}
          industry={industry}
          labels={industryLabels}
          tone={toneAt(experienceOffset + index)}
        />
      ))}
      <CtaBanner id="get-started" content={industriesCta} />
    </>
  );
};

export default WhoWeHelp;
