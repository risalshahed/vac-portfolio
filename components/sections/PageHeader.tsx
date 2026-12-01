import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import JsonLd from "@/components/seo/JsonLd";
import { uiText } from "@/content/site";
import { filled } from "@/lib/content";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import type { NavLink, SectionIntro } from "@/types/content";

type PageHeaderProps = {
  intro: SectionIntro;
  /** Home first, current page last. */
  breadcrumbs: NavLink[];
};

const PageHeader = ({ intro, breadcrumbs }: PageHeaderProps) => {
  const crumbs = filled(breadcrumbs);
  const showCrumbs = crumbs.length > 1;

  return (
    <Section
      labelledBy="page-title"
      tone="surface"
      className="border-b border-navy/10 py-12 sm:py-16 lg:py-20"
    >
      {showCrumbs && (
        <nav aria-label={uiText.breadcrumbLabel} className="mb-6">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-navy/70">
            {crumbs.map((crumb, index) => {
              const isCurrent = index === crumbs.length - 1;

              return (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  {index > 0 && (
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4 text-navy/40"
                    />
                  )}
                  {isCurrent ? (
                    <span aria-current="page" className="font-medium text-navy">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="rounded underline-offset-4 hover:text-primary-dark hover:underline"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <SectionHeader
        id="page-title"
        intro={intro}
        as="h1"
        size="lg"
        className="max-w-3xl"
      />

      {showCrumbs && <JsonLd data={buildBreadcrumbJsonLd(crumbs)} />}
    </Section>
  );
};

export default PageHeader;
