import { Mail, MapPin } from "lucide-react";
import Section from "@/components/layout/Section";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { site, uiText } from "@/content/site";
import { filled, isFilled } from "@/lib/content";
import { mailtoHref } from "@/lib/utils";
import type { LegalPage } from "@/types/content";

type LegalContentProps = {
  page: LegalPage;
};

const LegalContent = ({ page }: LegalContentProps) => {
  // A section is hidden once all of its paragraphs are TODO.
  const sections = page.sections
    .map((section) => ({ ...section, paragraphs: filled(section.paragraphs) }))
    .filter(
      (section) => isFilled(section.title) && section.paragraphs.length > 0,
    );

  return (
    <Section labelledBy="legal-notice-title" size="narrow">
      <div
        role="note"
        aria-labelledby="legal-notice-title"
        className="flex gap-4 rounded-xl border border-primary/30 bg-primary/5 p-5 sm:p-6"
      >
        <Icon name="Info" className="mt-0.5 size-5 shrink-0 text-primary-dark" />
        <div>
          <h2 id="legal-notice-title" className="font-semibold text-navy">
            {page.notice.title}
          </h2>
          <p className="mt-1 leading-relaxed text-navy/80">
            {page.notice.description}
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-10">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="scroll-mt-20"
          >
            <h2
              id={`${section.id}-title`}
              className="text-xl font-bold tracking-tight text-navy sm:text-2xl"
            >
              {section.title}
            </h2>
            <div className="mt-3 flex flex-col gap-3 leading-relaxed text-navy/80">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Card as="div" tone="surface" className="mt-12">
        <section aria-labelledby="legal-contact-title">
          <h2
            id="legal-contact-title"
            className="text-xl font-bold tracking-tight text-navy"
          >
            {page.contact.title}
          </h2>
          {isFilled(page.contact.intro) && (
            <p className="mt-2 leading-relaxed text-navy/75">
              {page.contact.intro}
            </p>
          )}
          <dl className="mt-5 flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <dt>
                <Mail aria-hidden="true" className="mt-0.5 size-5 text-primary" />
                <span className="sr-only">{uiText.emailLabel}</span>
              </dt>
              <dd>
                <a
                  href={mailtoHref(site.email)}
                  className="rounded font-medium break-all text-primary-dark underline-offset-4 hover:text-primary-darker hover:underline"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            {isFilled(site.address) && (
              <div className="flex items-start gap-3">
                <dt>
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-5 text-primary"
                  />
                  <span className="sr-only">{uiText.addressLabel}</span>
                </dt>
                <dd className="leading-relaxed text-navy/80">{site.address}</dd>
              </div>
            )}
          </dl>
        </section>
      </Card>
    </Section>
  );
};

export default LegalContent;
