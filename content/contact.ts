import type {
  ContactTopicOption,
  InnerPage,
  NavLink,
  ProcessStep,
  SelectOption,
} from "@/types/content";
import { homeCrumb } from "@/content/site";
import { CONTACT_PATH } from "@/lib/content";

/** Query param that preselects a topic, e.g. /contact?topic=audit */
export const CONTACT_TOPIC_PARAM = "topic";

/** Hidden field bots fill in; a filled value is treated as spam. */
export const HONEYPOT_FIELD = "company_website";

// "What do you need?" options. `subjectTag` goes in the email subject: "[Audit] …".
export const contactTopics = [
  {
    value: "support",
    label: "Support for my business",
    subjectTag: "Support",
  },
  {
    value: "audit",
    label: "Free missed-call audit (car washes)",
    subjectTag: "Audit",
  },
  { value: "sales-support", label: "Sales support", subjectTag: "Sales" },
  {
    value: "marketing-operations",
    label: "Marketing operations",
    subjectTag: "Marketing",
  },
  { value: "other", label: "Something else", subjectTag: "Other" },
] as const satisfies readonly ContactTopicOption[];

export type ContactTopic = (typeof contactTopics)[number]["value"];

/** Reads a ?topic= value; unknown or missing values return undefined. */
export const toContactTopic = (
  value: string | null | undefined,
): ContactTopic | undefined => {
  return contactTopics.find((topic) => topic.value === value)?.value;
};

/** Contact link that preselects a topic in the form. */
export const contactTopicHref = (topic: ContactTopic) => {
  return `${CONTACT_PATH}?${CONTACT_TOPIC_PARAM}=${topic}`;
};

export const industryOptions = [
  { value: "ecommerce", label: "Ecommerce / Shopify" },
  { value: "car-wash", label: "Car wash / Detailing" },
  { value: "other", label: "Other" },
] as const satisfies readonly SelectOption[];

export const teamSizeOptions = [
  { value: "1-10", label: "1–10 people" },
  { value: "11-50", label: "11–50 people" },
  { value: "51-200", label: "51–200 people" },
  { value: "200+", label: "200+ people" },
] as const satisfies readonly SelectOption[];

export const contactPage: InnerPage & {
  formTitle: string;
  nextStepsTitle: string;
  nextSteps: ProcessStep[];
  bookingPrompt: string;
  bookingLink: NavLink;
  emailPrompt: string;
} = {
  meta: {
    title: "Contact us",
    description:
      "Tell us about your support inbox, phones or back office. We reply within one business day and set up a 20-minute call to see if we're the right fit.",
    path: CONTACT_PATH,
  },
  heading: {
    eyebrow: "Contact",
    title: "Let's talk about your support",
    intro:
      "Tell us a little about your business and what you want taken off your plate. We'll come back with clear next steps, not a sales sequence.",
  },
  breadcrumbs: [homeCrumb, { label: "Contact", href: CONTACT_PATH }],
  formTitle: "Send us a message",
  nextStepsTitle: "What happens next",
  nextSteps: [
    {
      title: "We reply within one business day",
      description:
        "A founder reads every message and replies personally with a few questions and times for a call.",
    },
    {
      title: "20-minute discovery call",
      description:
        "We look at your channels, volumes, tools and the work you want handled, and tell you honestly whether we're a fit.",
    },
    {
      title: "Written proposal",
      description:
        "You get a scope, coverage hours, escalation limits and a fixed monthly price. A 30-day paid pilot is available if you'd like to start there.",
    },
  ],
  bookingPrompt: "Prefer to pick a time straight away?",
  // href is replaced by site.bookingUrl via resolveCta(); hidden while that is a TODO.
  bookingLink: { label: "Book a 20-minute call", href: CONTACT_PATH },
  emailPrompt: "Or email us directly at",
};

export const contactForm = {
  fields: {
    topic: { label: "What do you need?", placeholder: "Choose one" },
    name: { label: "Your name" },
    email: { label: "Work email" },
    company: { label: "Company" },
    website: {
      label: "Website",
      placeholder: "yourbrand.com",
    },
    industry: { label: "Industry", placeholder: "Choose your industry" },
    teamSize: { label: "Team size", placeholder: "Choose a range" },
    message: {
      label: "How can we help?",
      hint: "Your channels, rough volumes and the work you'd like handed over.",
    },
  },
  optionalLabel: "(optional)",
  honeypotLabel: "Leave this field empty",
  submitLabel: "Send message",
  pendingLabel: "Sending…",
  successTitle: "Thanks, we've got your message",
  successMessage:
    "We'll reply within one business day. Keep an eye on your inbox (and your spam folder, just in case).",
  errorSummary: "Please fix the highlighted fields and try again.",
  sendError:
    "Something went wrong sending your message. Please try again, or email us directly.",
  errors: {
    topic: "Choose what you need help with.",
    name: "Enter your name.",
    nameTooLong: "Keep your name under 100 characters.",
    email: "Enter a valid work email address.",
    company: "Enter your company name.",
    companyTooLong: "Keep the company name under 120 characters.",
    website: "Enter a valid website, e.g. yourbrand.com.",
    industry: "Choose your industry.",
    teamSize: "Choose your team size.",
    message: "Tell us a little about what you need (at least 10 characters).",
    messageTooLong: "Keep your message under 5,000 characters.",
  },
};

// Shown instead of the form until email sending is configured (see lib/email/config.ts).
export const contactEmailFallback = {
  title: "Email us",
  intro:
    "Tell us a little about your business and the work you'd like taken off your plate. A founder reads every email and replies within one business day.",
  addressLabel: "Our email address",
  buttonLabel: "Email us",
  templateNote:
    "Your email app opens with a short template. Fill in what you can; a few lines is plenty.",
  subject: "Website enquiry",
  /** Used for a ?topic= link. {tag} = topic subjectTag, {label} = topic label. */
  topicSubject: "[{tag}] {label}",
  /** Prefilled email body; reuses the form's field labels. */
  bodyFields: [
    contactForm.fields.name.label,
    contactForm.fields.company.label,
    contactForm.fields.website.label,
    contactForm.fields.industry.label,
    contactForm.fields.teamSize.label,
  ],
  bodyQuestion: contactForm.fields.message.label,
};

/** Subject for the fallback mailto link, e.g. "[Audit] Free missed-call audit (car washes)". */
export const fallbackEmailSubject = (topic?: ContactTopic) => {
  const option = contactTopics.find((item) => item.value === topic);
  if (!option) return contactEmailFallback.subject;
  return contactEmailFallback.topicSubject
    .replace("{tag}", option.subjectTag)
    .replace("{label}", option.label);
};

export const fallbackEmailBody = () => {
  return [
    ...contactEmailFallback.bodyFields.map((label) => `${label}: `),
    "",
    contactEmailFallback.bodyQuestion,
    "",
  ].join("\n");
};

// Internal notification email (sent to the founders, not the visitor).
export const contactEmail = {
  /** {tag} = topic subjectTag, {company} = company name. */
  subject: "[{tag}] New enquiry from {company}",
  intro: "New enquiry from the website contact form.",
  notProvided: "Not provided",
};
