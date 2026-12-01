import CtaBanner from "@/components/sections/CtaBanner";
import DetailGroups from "@/components/sections/DetailGroups";
import InPageNav from "@/components/sections/InPageNav";
import PageHeader from "@/components/sections/PageHeader";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ServiceSection from "@/components/sections/ServiceSection";
import JsonLd from "@/components/seo/JsonLd";
import { processIntro, processSteps } from "@/content/home";
import {
  additionalServices,
  ADDITIONAL_SERVICES_ID,
  serviceLabels,
  services,
  servicesCta,
  servicesPage,
} from "@/content/services";
import { filled } from "@/lib/content";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata(servicesPage.meta);

const Services = () => {
  // Same filtered list feeds the markup, the in-page nav and the JSON-LD.
  const items = filled(services);
  const toneAt = (index: number) => (index % 2 === 0 ? "white" : "surface");

  return (
    <>
      <PageHeader
        intro={servicesPage.heading}
        breadcrumbs={servicesPage.breadcrumbs}
      />
      <InPageNav
        label={serviceLabels.navLabel}
        links={[
          ...items.map((service) => ({
            label: service.title,
            href: `#${service.id}`,
          })),
          {
            label: additionalServices.intro.title,
            href: `#${ADDITIONAL_SERVICES_ID}`,
          },
        ]}
      />
      {items.map((service, index) => (
        <ServiceSection
          key={service.id}
          service={service}
          labels={serviceLabels}
          tone={toneAt(index)}
        />
      ))}
      <DetailGroups
        id={ADDITIONAL_SERVICES_ID}
        content={additionalServices}
        tone={toneAt(items.length)}
        className="scroll-mt-32"
      />
      <ProcessSteps
        id="how-it-works"
        intro={processIntro}
        steps={processSteps}
        tone={toneAt(items.length + 1)}
      />
      <CtaBanner id="get-started" content={servicesCta} />
      {items.length > 0 && <JsonLd data={buildServiceJsonLd(items)} />}
    </>
  );
};

export default Services;
