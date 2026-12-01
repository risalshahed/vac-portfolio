import type {
  CtaBannerContent,
  DetailGroupsContent,
  InnerPage,
  Service,
} from "@/types/content";
import { homeCrumb } from "@/content/site";

export const servicesPage: InnerPage = {
  meta: {
    title: "Services",
    description:
      "Virtual assistants for customer support, phones, back office and general admin, working inside your own tools with weekday, weekend or 24/7 coverage.",
    path: "/services",
  },
  heading: {
    eyebrow: "Services",
    title: "Virtual assistants for your support, admin and back office",
    intro:
      "Our virtual assistants run the day-to-day work inside your tools, follow your policies, and escalate the decisions that should stay with you. Every service comes with QA and a weekly report.",
  },
  breadcrumbs: [homeCrumb, { label: "Services", href: "/services" }],
};

export const serviceLabels = {
  navLabel: "Services on this page",
  included: "What's included",
  escalated: "What we escalate to you",
  outcomes: "Typical outcomes",
};

export const ADDITIONAL_SERVICES_ID = "additional-services";

/** Add-ons on top of a VA plan, billed at the standard hourly rates. */
export const additionalServices: DetailGroupsContent = {
  intro: { title: "Additional services" },
  groups: [
    {
      title: "Sales support",
      intro:
        "Process-driven sales work, done by your virtual assistant at the standard hourly rate.",
      items: [
        "Lead list building: We build and verify lists of target customers from sources like Apollo, LinkedIn and Google Maps.",
        "Appointment setting (SDR): We send outbound emails and LinkedIn messages, handle the replies and book meetings on your calendar.",
        "Quote and lead follow-up: We follow up on every quote and new lead, so fewer leads slip away. Useful for home services, auto and construction businesses.",
        "CRM upkeep: We keep your pipeline up to date, remove duplicates and move deals to the right stage in HubSpot, Pipedrive or GoHighLevel.",
        "Customer win-back: We contact inactive customers and cancelled members by email or SMS to bring them back.",
      ],
      note: "We only call or text contacts who have given consent. We don't make cold calls or send cold SMS.",
    },
    {
      title: "Marketing operations",
      intro:
        "Day-to-day marketing work that keeps your channels running, done by your virtual assistant at the standard hourly rate.",
      items: [
        "Review and reputation management: We ask customers for reviews, reply to reviews and escalate negative reviews to you. Works for car washes, clinics, salons and other local businesses.",
        "Google Business Profile management: We keep your posts, photos, Q&A and opening hours up to date, so local customers can find you.",
        "Social media management: We schedule content, reply to comments and DMs, and turn one piece of content into several formats.",
        "Email marketing operations: We set up campaigns in Klaviyo or Mailchimp, segment your lists and run abandoned-cart and win-back flows. Ideal for Shopify stores.",
        "Marketplace listings: We write and optimize product listings on Amazon, Etsy and Shopify.",
        "Ad operations support: We build campaign reports, upload creatives and check budget pacing. This is operations support, not ad strategy.",
      ],
    },
  ],
  note: "Software, subscriptions and ad spend are not included. This covers tools such as Apollo, HubSpot, Pipedrive, GoHighLevel, Klaviyo and Mailchimp. You pay for these directly.",
};

export const servicesCta: CtaBannerContent = {
  title: "Not sure which service fits?",
  description:
    "Tell us what's filling your inbox and your week. On a 20-minute call we'll map it to the right mix of support, phones and back office.",
  primaryCta: {
    label: "Book a 20-minute call",
    href: "/contact",
    variant: "primary",
    booking: true,
  },
  secondaryCta: {
    label: "See pricing",
    href: "/pricing",
    variant: "secondary",
  },
};

export const services: Service[] = [
  {
    id: "support-desk",
    title: "Customer support desk",
    summary:
      "We run your inbox across email, chat, SMS and social DMs, on a shared desk or with a dedicated agent.",
    included: [
      "Email, live chat, SMS and social DM handling",
      "Work inside your own helpdesk (Gorgias, Zendesk, Gmail, Help Scout and similar)",
      "Playbooks and saved replies written with you during onboarding",
      "Ticket tagging so you can see what customers contact you about",
      "A named primary agent and a trained backup",
      "QA on sampled tickets every week",
    ],
    escalatedToYou: [
      "Refunds, credits or replacements above your written limit",
      "Legal, press or safety issues",
      "Angry customers who ask for the owner",
      "Anything your playbook doesn't cover",
    ],
    outcomes: [
      "Customers get consistent, on-brand answers",
      "Your inbox stays under control, even in busy weeks",
      "You see recurring issues early and can fix them at the source",
    ],
    icon: "Inbox",
  },
  {
    id: "phone-messaging",
    title: "Phone and messaging coverage",
    summary:
      "Calls and texts handled, follow-ups made, and missed calls returned. Live call answering is available on Dedicated plans.",
    included: [
      "Inbound texts answered during your agreed hours",
      "Live calls answered on Dedicated plans",
      "On shared plans, missed calls and voicemails returned within the first-reply time",
      "Outbound follow-up calls and SMS (missed calls, failed payments, callbacks)",
      "Call notes logged in your CRM or helpdesk",
      "Scripts and call flows agreed with you before go-live",
    ],
    escalatedToYou: [
      "Urgent on-site issues that need your team",
      "Complaints that need an owner or manager",
      "Requests outside the agreed scripts",
    ],
    outcomes: [
      "Fewer missed calls and lost leads",
      "Faster callbacks and payment follow-up",
      "A clear record of every conversation",
    ],
    icon: "PhoneCall",
    note: "Phone numbers, call minutes, SMS credits and any AI tools are paid by you directly.",
  },
  {
    id: "back-office",
    title: "Back-office operations",
    summary:
      "The repeatable admin that keeps the business running: order and booking workflows, CRM upkeep, data checks, reconciliation and review replies.",
    included: [
      "Order and booking workflows: edits, cancellations, address changes, reships",
      "CRM and helpdesk upkeep: contacts, tags, notes and pipelines",
      "Data entry and validation",
      "Reconciliation between platforms, payments and spreadsheets",
      "Review monitoring and replies",
      "Written procedures for every task we take on",
    ],
    escalatedToYou: [
      "Mismatches we can't explain from the data",
      "Changes to pricing, policies or supplier terms",
      "Anything involving money above your agreed limit",
    ],
    outcomes: [
      "Clean, up-to-date records",
      "Fewer errors slipping through to customers",
      "Your team gets hours back each week for higher-value work",
    ],
    icon: "ClipboardList",
  },
  {
    id: "general-admin",
    title: "General / Admin VA",
    summary:
      "The everyday admin most small and medium businesses ask for first, handled by a virtual assistant who follows your written process.",
    included: [
      "Email and calendar management",
      "Research and data entry",
      "Lead lists and CRM updates",
      "Social media scheduling",
      "Bookkeeping support",
      "Document prep",
    ],
    escalatedToYou: [
      "Decisions above your written limits",
      "Professional advice that needs a license (legal, medical, financial or tax)",
      "Work outside the agreed scope or hours",
    ],
    outcomes: [
      "Routine admin done every day to a written process",
      "Your inbox, calendar and records kept up to date",
      "More of your week free for the work only you can do",
    ],
    icon: "BriefcaseBusiness",
  },
  {
    id: "tech-enabled",
    title: "Tech-enabled operations",
    summary:
      "Helpdesk setup, automations, integrations and booking or channel sync that help our team, and yours, work faster and more reliably.",
    included: [
      "Helpdesk setup and clean-up: views, tags, macros and routing",
      "Automations for repetitive steps",
      "Integrations between your helpdesk, store, CRM and spreadsheets",
      "Booking and channel calendar sync",
      "Dashboards for the weekly report",
    ],
    escalatedToYou: [
      "Access and permission approvals",
      "Changes to live systems before they go out",
      "Choices about new paid tools",
    ],
    outcomes: [
      "Less manual copy-paste between tools",
      "Fewer mistakes from out-of-date data",
      "Support operations that keep working as you grow",
    ],
    icon: "Workflow",
    note: "This supports our managed services. Developer-led work is scoped and quoted separately.",
  },
];
