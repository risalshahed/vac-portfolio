import type { Metadata } from "next";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import Button from "@/components/ui/Button";
import { notFoundPage } from "@/content/site";
import { filled } from "@/lib/content";

export const metadata: Metadata = {
  title: notFoundPage.title,
  description: notFoundPage.description,
  robots: { index: false, follow: true },
};

// Rendered inside the root layout's <main>, so no landmark of its own.
const NotFound = () => {
  const links = filled(notFoundPage.links);

  return (
    <Section
      labelledBy="not-found-title"
      size="narrow"
      className="py-20 sm:py-28"
    >
      <SectionHeader
        id="not-found-title"
        intro={notFoundPage.heading}
        as="h1"
        size="lg"
        align="center"
      />
      {links.length > 0 && (
        <ul className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          {links.map((link) => (
            <li key={link.href}>
              <Button
                href={link.href}
                variant={link.variant ?? "secondary"}
                size="lg"
                className="w-full sm:w-auto"
              >
                {link.label}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
};

export default NotFound;
