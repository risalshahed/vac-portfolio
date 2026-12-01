import { Suspense } from "react";
import BookingFormSection from "@/components/booking/BookingFormSection";
import Section from "@/components/layout/Section";
import ContactEmailFallback from "@/components/forms/ContactEmailFallback";
import ContactEmailFallbackWithTopic from "@/components/forms/ContactEmailFallbackWithTopic";
import ContactForm from "@/components/forms/ContactForm";
import ContactFormWithTopic from "@/components/forms/ContactFormWithTopic";
import PageHeader from "@/components/sections/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { contactEmailFallback, contactPage } from "@/content/contact";
import { site } from "@/content/site";
import { CONTACT_PATH, filled, resolveCta } from "@/lib/content";
import { isContactEmailConfigured } from "@/lib/email/config";
import { buildPageMetadata } from "@/lib/seo";
import { mailtoHref } from "@/lib/utils";

export const metadata = buildPageMetadata(contactPage.meta);

const Contact = () => {
  // Read at build time (the page is static): no email env vars, no form.
  const showForm = isContactEmailConfigured();
  const steps = filled(contactPage.nextSteps);
  const booking = resolveCta({ ...contactPage.bookingLink, booking: true });
  // Until site.bookingUrl is filled the link would point back to this page.
  const showBooking = booking.href !== CONTACT_PATH;
  // The fallback block already leads with the email address.
  const showEmailPrompt = showForm;

  return (
    <>
      <PageHeader
        intro={contactPage.heading}
        breadcrumbs={contactPage.breadcrumbs}
      />

      <Section id="enquiry" labelledBy="enquiry-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
          <Card>
            <h2
              id="enquiry-title"
              className="mb-6 text-2xl font-bold tracking-tight text-navy"
            >
              {showForm ? contactPage.formTitle : contactEmailFallback.title}
            </h2>
            {/* ?topic= is read on the client; the plain version renders statically. */}
            {showForm ? (
              <Suspense fallback={<ContactForm />}>
                <ContactFormWithTopic />
              </Suspense>
            ) : (
              <Suspense fallback={<ContactEmailFallback />}>
                <ContactEmailFallbackWithTopic />
              </Suspense>
            )}
          </Card>

          <aside
            aria-labelledby={steps.length > 0 ? "next-steps-title" : undefined}
            className="flex flex-col gap-8"
          >
            {steps.length > 0 && (
              <div>
                <h2
                  id="next-steps-title"
                  className="text-2xl font-bold tracking-tight text-navy"
                >
                  {contactPage.nextStepsTitle}
                </h2>
                <ol className="mt-6 flex flex-col gap-6">
                  {steps.map((step, index) => (
                    <li key={step.title} className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white"
                      >
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold text-navy">
                          {step.title}
                        </h3>
                        <p className="mt-1 leading-relaxed text-navy/75">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {(showBooking || showEmailPrompt) && (
              <Card tone="surface" className="flex flex-col gap-4">
                {showBooking && (
                  <div>
                    <p className="text-navy/80">{contactPage.bookingPrompt}</p>
                    <Button
                      href={booking.href}
                      external={booking.external}
                      className="mt-3 w-full sm:w-auto"
                    >
                      {booking.label}
                    </Button>
                  </div>
                )}
                {showEmailPrompt && (
                  <p className="text-navy/80">
                    {contactPage.emailPrompt}{" "}
                    <a
                      href={mailtoHref(site.email)}
                      className="inline-flex items-center gap-1.5 font-semibold break-all text-primary-dark underline-offset-4 hover:text-primary-darker hover:underline"
                    >
                      <Icon name="Mail" className="size-4 shrink-0" />
                      {site.email}
                    </a>
                  </p>
                )}
              </Card>
            )}
          </aside>
        </div>
      </Section>

      <BookingFormSection />
    </>
  );
};

export default Contact;
