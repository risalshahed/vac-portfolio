import Section from "@/components/layout/Section";
import CtaBanner from "@/components/sections/CtaBanner";
import DetailList from "@/components/sections/DetailList";
import FounderCard from "@/components/sections/FounderCard";
import PageHeader from "@/components/sections/PageHeader";
import SectionHeader from "@/components/sections/SectionHeader";
import ServiceGrid from "@/components/sections/ServiceGrid";
import TrustAndSecurity from "@/components/sections/TrustAndSecurity";
import Card from "@/components/ui/Card";
import { aboutPage, founders, howWeWork, standards } from "@/content/about";
import { isFilled } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata(aboutPage.meta);

const About = () => {
  // Founders stay visible while their bios are TODO; only a missing name hides one.
  const team = founders.filter((founder) => isFilled(founder.name));

  return (
    <>
      <PageHeader
        intro={aboutPage.heading}
        breadcrumbs={aboutPage.breadcrumbs}
      />

      <Section id="mission" labelledBy="mission-title" size="narrow">
        <SectionHeader id="mission-title" intro={aboutPage.mission} />
      </Section>

      {team.length > 0 && (
        <Section id="founders" labelledBy="founders-title" tone="surface">
          <SectionHeader id="founders-title" intro={aboutPage.foundersIntro} />
          <ul className="mt-10 grid gap-6 lg:grid-cols-2">
            {team.map((founder, index) => (
              <FounderCard
                key={founder.name}
                founder={founder}
                accent={index % 2 === 0 ? "navy" : "primary"}
              />
            ))}
          </ul>
        </Section>
      )}

      <ServiceGrid
        id="how-we-work"
        intro={aboutPage.howWeWorkIntro}
        items={howWeWork}
      />

      <Section id="our-team" labelledBy="our-team-title" tone="surface">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeader id="our-team-title" intro={aboutPage.teamIntro} />
          <Card>
            <DetailList
              id="team-points"
              title={aboutPage.teamPointsTitle}
              items={aboutPage.teamPoints}
            />
          </Card>
        </div>
      </Section>

      <TrustAndSecurity
        id="standards"
        intro={aboutPage.standardsIntro}
        items={standards}
      />

      <CtaBanner id="careers" content={aboutPage.careersCta} />
    </>
  );
};

export default About;
