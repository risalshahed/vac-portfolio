import LegalContent from "@/components/sections/LegalContent";
import PageHeader from "@/components/sections/PageHeader";
import { privacyPage } from "@/content/legal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata(privacyPage.meta);

const Privacy = () => {
  return (
    <>
      <PageHeader
        intro={privacyPage.heading}
        breadcrumbs={privacyPage.breadcrumbs}
      />
      <LegalContent page={privacyPage} />
    </>
  );
};

export default Privacy;
