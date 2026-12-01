import type { CtaBannerContent, InnerPage, Service } from "@/types/content";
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
