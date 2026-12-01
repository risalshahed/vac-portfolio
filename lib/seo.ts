import type { Metadata } from "next";
import type {
  BreadcrumbList,
  FAQPage,
  Organization,
  Service as ServiceSchema,
  WebSite,
  WithContext,
} from "schema-dts";
import { founders } from "@/content/about";
import { site } from "@/content/site";
import { filled, isFilled } from "@/lib/content";
import type { FaqItem, NavLink, PageMeta, Service } from "@/types/content";

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

const organizationId = absoluteUrl("/#organization");
const websiteId = absoluteUrl("/#website");
const areaServed = ["US", "GB"];

/** Rendered by app/opengraph-image.tsx; repeated per page because a page's openGraph replaces the inherited image. */
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}: ${site.tagline}`,
};

// Optional fields are only added when the founders have filled them in.
export const buildOrganizationJsonLd = (): WithContext<Organization> => {
  const sameAs = filled(site.socialLinks).map((link) => link.href);
  const founderNames = founders.map((f) => f.name).filter(isFilled);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    alternateName: site.shortName,
    url: absoluteUrl("/"),
    description: site.description,
    email: site.email,
    areaServed,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      availableLanguage: ["English"],
    },
    ...(isFilled(site.address) && { address: site.address }),
    ...(sameAs.length > 0 && { sameAs }),
    ...(founderNames.length > 0 && {
      founder: founderNames.map((name) => ({
        "@type": "Person" as const,
        name,
      })),
    }),
  };
};

export const buildWebSiteJsonLd = (): WithContext<WebSite> => {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": organizationId },
  };
};

/** Page metadata with canonical URL; OpenGraph/Twitter repeat the layout defaults because Next.js does not deep-merge them. */
export const buildPageMetadata = ({
  title,
  description,
  path,
}: PageMeta): Metadata => {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      title,
      description,
      url: path,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultOgImage],
    },
  };
};

/** Pass the same filtered list the page renders so markup and JSON-LD match. */
export const buildFaqPageJsonLd = (items: FaqItem[]): WithContext<FAQPage> => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
};

/** Pass the same filtered trail the page renders (Home first). */
export const buildBreadcrumbJsonLd = (
  items: NavLink[],
): WithContext<BreadcrumbList> => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
};

/** One Service per item, anchored to its section on /services. */
export const buildServiceJsonLd = (
  items: Service[],
): WithContext<ServiceSchema>[] => {
  return items.map((service) => {
    const url = absoluteUrl(`/services#${service.id}`);
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": url,
      url,
      name: service.title,
      serviceType: service.title,
      description: service.summary,
      provider: { "@id": organizationId },
      areaServed,
    };
  });
};
