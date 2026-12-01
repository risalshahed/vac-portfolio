import LegalContent from "@/components/sections/LegalContent";
import PageHeader from "@/components/sections/PageHeader";
import { termsPage } from "@/content/legal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata(termsPage.meta);

const Terms = () => {
  return (
    <>
      <PageHeader
        intro={termsPage.heading}
        breadcrumbs={termsPage.breadcrumbs}
      />
      <LegalContent page={termsPage} />
    </>
  );
};

export default Terms;
