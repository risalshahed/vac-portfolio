import { Resend } from "resend";
import {
  contactEmail,
  contactForm,
  contactTopics,
  industryOptions,
  teamSizeOptions,
} from "@/content/contact";
import {
  CONTACT_EMAIL_ENV_VARS,
  getContactEmailConfig,
} from "@/lib/email/config";
import type { ContactInput } from "@/lib/validations/contact";

const labelOf = (
  options: readonly { value: string; label: string }[],
  value: string,
) => options.find((option) => option.value === value)?.label ?? value;

/** Collapses whitespace so user input can't add lines to the subject. */
const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

export const buildContactSubject = (input: ContactInput) => {
  const tag =
    contactTopics.find((topic) => topic.value === input.topic)?.subjectTag ??
    input.topic;

  return contactEmail.subject
    .replace("{tag}", tag)
    .replace("{company}", oneLine(input.company));
};

const buildContactText = (input: ContactInput) => {
  const { fields } = contactForm;
  const rows: [string, string][] = [
    [fields.topic.label, labelOf(contactTopics, input.topic)],
    [fields.name.label, input.name],
    [fields.email.label, input.email],
    [fields.company.label, input.company],
    [fields.website.label, input.website ?? contactEmail.notProvided],
    [fields.industry.label, labelOf(industryOptions, input.industry)],
    [fields.teamSize.label, labelOf(teamSizeOptions, input.teamSize)],
  ];

  return [
    contactEmail.intro,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `${fields.message.label}`,
    input.message,
  ].join("\n");
};

/** Sends the enquiry to the founders. Returns false when sending fails. */
export const sendContactEmail = async (input: ContactInput) => {
  // /contact hides the form when this is null, so this only guards direct posts.
  const config = getContactEmailConfig();
  if (!config) {
    console.error(
      `[contact] Missing env: ${CONTACT_EMAIL_ENV_VARS.join(", ")}.`,
    );
    return false;
  }

  const { apiKey, to, from } = config;
  const subject = buildContactSubject(input);
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: input.email,
    subject,
    text: buildContactText(input),
  });

  if (error) {
    console.error("[contact] Resend error:", error.name, error.message);
    return false;
  }

  return true;
};
