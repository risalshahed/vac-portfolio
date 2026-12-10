import type {
  CtaBannerContent,
  ExperienceHighlight,
  FeatureItem,
  Hero,
  PageMeta,
  ProcessStep,
  SectionIntro,
} from "@/types/content";
import { vshNote, vshRoutingNote, vshUrl } from "@/content/site";

export const homeMeta: PageMeta = {
  title: "Virtual assistants for small and medium businesses",
  description:
    "Virtual assistants for small and medium businesses in the US and UK. Shopify and car wash specialists, with weekday, weekend or 24/7 coverage from $2.80/hr.",
  path: "/",
};

export const hero: Hero = {
  eyebrow: "Virtual assistants for US and UK businesses",
  title: "Customer support and back-office operations, handled.",
  subtitle:
    "Experienced virtual assistants for small and medium businesses: specialists in Shopify and car washes, ready for any industry. We work inside your tools, follow your policies and send you a report every week. Weekday, weekend or 24/7 coverage.",
  primaryCta: {
    label: "Book a 20-minute call",
    href: "/contact",
    variant: "primary",
    booking: true,
  },
  secondaryCta: {
    label: "See how we work",
    href: "#how-it-works",
    variant: "secondary",
  },
  note: "From $2.80/hr. Prepaid monthly in USD. 30-day paid pilot available.",
  visual: {
    ariaLabel:
      "Example of a VAC assistant's daily queue across inbox, SMS, reviews, orders and data entry",
    title: "Today's queue",
    badge: "Following your SOPs",
    items: [
      {
        channel: "inbox",
        label: "Inbox",
        task: "“Where's my order?” answered",
        tag: "Online store",
        status: "done",
      },
      {
        channel: "sms",
        label: "SMS",
        task: "Saturday detailing booking confirmed",
        tag: "Car wash",
        status: "done",
      },
      {
        channel: "reviews",
        label: "Reviews",
        task: "Replied to a 3-star Google review",
        status: "done",
      },
      {
        channel: "orders",
        label: "Orders",
        task: "Refund above limit, sent to owner for approval",
        status: "escalated",
      },
      {
        channel: "data",
        label: "Data entry",
        task: "Weekly invoices reconciled",
        status: "in-progress",
      },
    ],
    statusLabels: {
      done: "Done",
      "in-progress": "In progress",
      escalated: "Escalated",
    },
    report: {
      title: "Weekly report",
      detail: "Sent every Friday",
    },
  },
};

export const plateIntro: SectionIntro = {
  eyebrow: "What we take off your plate",
  title: "The daily work that keeps customers happy",
  intro:
    "From the first message to the weekly report, our virtual assistants handle the repeatable work so you can focus on running the business.",
};

export const plateItems: FeatureItem[] = [
  {
    title: "Inbox and messaging",
    description:
      "Email, chat, SMS and social DMs answered in your voice, inside your own helpdesk.",
    icon: "Inbox",
  },
  {
    title: "Phone and SMS follow-up",
    description:
      "Calls answered, callbacks made and missed calls followed up, with notes logged every time.",
    icon: "PhoneCall",
  },
  {
    title: "Order and booking workflows",
    description:
      "Order changes, returns, replacements, bookings and cancellations handled within your rules.",
    icon: "PackageCheck",
  },
  {
    title: "Reviews",
    description:
      "Google and marketplace reviews answered promptly and professionally, with problems flagged to you.",
    icon: "Star",
  },
  {
    title: "Data entry and reconciliation",
    description:
      "Records kept clean and checked across your store, CRM, payments and spreadsheets.",
    icon: "Database",
  },
  {
    title: "Weekly reporting",
    description:
      "A short weekly report on volume, recurring issues, escalations and what we'd fix next.",
    icon: "ChartColumn",
  },
];

export const processIntro: SectionIntro = {
  eyebrow: "How it works",
  title: "From first call to live support in about two weeks",
  intro:
    "A simple, structured start. You agree the rules once; we follow them every day.",
};

export const processSteps: ProcessStep[] = [
  {
    title: "Discovery call",
    description:
      "20 minutes on your channels, volumes, tools and the work you want handled. We'll tell you honestly if we're a fit.",
    duration: "20 minutes",
  },
  {
    title: "Onboarding",
    description:
      "We get access to your tools, write playbooks with you and agree escalation and refund limits in writing.",
    duration: "5–10 business days",
  },
  {
    title: "Go live on one queue",
    description:
      "We start on a single queue or channel, check quality closely, then expand once you're happy.",
  },
  {
    title: "Weekly report and QA",
    description:
      "Every week you get a report and QA results on sampled tickets, plus recommendations to reduce repeat contacts.",
    duration: "Every week",
  },
];

export const experienceHighlight: ExperienceHighlight = {
  intro: {
    eyebrow: "Our experience",
    title: "Our team already runs 24/7 support operations",
    intro: `Through our mother company Virtual Super Host, our team runs rostered, round-the-clock guest communication and back-office support for short-term rental hosts on Airbnb, Booking.com and other channels. ${vshRoutingNote}`,
  },
  points: [
    "24/7 rostered shifts with named agents and trained backups",
    "Guest messages and calls across multiple booking channels",
    "Clear escalation to hosts, cleaners and maintenance",
    "QA, reporting and written procedures for every task",
  ],
  stats: [
    { value: "TODO: number", label: "TODO: properties supported" },
    {
      value: "TODO: number",
      label: "TODO: guest conversations handled per month",
    },
    { value: "TODO: time", label: "TODO: typical first response time" },
  ],
  note: vshNote,
  cta: {
    label: "Visit Virtual Super Host",
    href: vshUrl,
    external: true,
    variant: "secondary",
  },
};

export const trustIntro: SectionIntro = {
  eyebrow: "Trust and security",
  title: "Your customers, your rules, handled with care",
  intro:
    "You're trusting us with your customers and your systems. Here's how we protect both.",
};

export const trustItems: FeatureItem[] = [
  {
    title: "Named primary and trained backup",
    description:
      "You always know who is working on your account, and cover is in place for leave and sick days.",
    icon: "Users",
  },
  {
    title: "QA on sampled tickets",
    description:
      "We review a sample of conversations every week for accuracy, tone and policy, and share the results with you.",
    icon: "ClipboardCheck",
  },
  {
    title: "MFA and least-privilege access",
    description:
      "Multi-factor authentication on every account, and only the access each task needs.",
    icon: "ShieldCheck",
  },
  {
    title: "We never take card numbers",
    description:
      "Our team never asks for, stores or types in customer card details. Payments stay in your payment systems.",
    icon: "CreditCard",
  },
  {
    title: "Written escalation and refund limits",
    description:
      "What we can approve, and what comes to you, is agreed in writing before we go live.",
    icon: "FileCheck",
  },
];

export const industryCardLabels = {
  learnMore: "Learn more",
};

export const homeFaqIntro: SectionIntro = {
  eyebrow: "FAQ",
  title: "Common questions",
};

export const homeCta: CtaBannerContent = {
  title: "Ready to hand over the inbox?",
  description:
    "Book a 20-minute call. We'll look at your channels and volumes and tell you exactly how we'd run your support.",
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
