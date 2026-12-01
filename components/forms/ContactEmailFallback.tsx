import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import {
  contactEmailFallback,
  fallbackEmailBody,
  fallbackEmailSubject,
  type ContactTopic,
} from "@/content/contact";
import { site } from "@/content/site";
import { mailtoHref } from "@/lib/utils";

type ContactEmailFallbackProps = {
  /** Adds the topic tag to the subject, e.g. "[Audit] …". */
  topic?: ContactTopic;
};

// Shown in place of the contact form while email sending is not configured.
const ContactEmailFallback = ({ topic }: ContactEmailFallbackProps) => {
  const href = mailtoHref(
    site.email,
    fallbackEmailSubject(topic),
    fallbackEmailBody(),
  );

  return (
    <div className="flex flex-col gap-6">
      <p className="leading-relaxed text-navy/80">
        {contactEmailFallback.intro}
      </p>

      <div className="rounded-xl border border-navy/10 bg-surface p-5 sm:p-6">
        <p className="text-sm font-semibold text-navy/75">
          {contactEmailFallback.addressLabel}
        </p>
        <p className="mt-1 text-lg font-bold break-all text-navy sm:text-xl">
          {site.email}
        </p>
        <Button href={href} size="lg" className="mt-5 w-full sm:w-auto">
          <Icon name="Mail" className="size-5" />
          {contactEmailFallback.buttonLabel}
        </Button>
      </div>

      <p className="text-sm text-navy/75">
        {contactEmailFallback.templateNote}
      </p>
    </div>
  );
};

export default ContactEmailFallback;
