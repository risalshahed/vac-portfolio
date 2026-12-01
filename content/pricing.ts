import type {
  CtaBannerContent,
  InnerPage,
  PlanComparison,
  PricingPlan,
  SectionIntro,
} from "@/types/content";
import { contactTopicHref } from "@/content/contact";
import { homeCrumb } from "@/content/site";

export const pricingPage: InnerPage & {
  plansTitle: string;
  planLabels: { features: string };
  notesTitle: string;
  notes: string[];
  faqIntro: SectionIntro;
  cta: CtaBannerContent;
} = {
  meta: {
    title: "Pricing",
    description:
      "Simple monthly pricing for managed customer support: shared desk or dedicated seat from $600/month, and car wash AI + human desk from $600 per site.",
    path: "/pricing",
  },
  breadcrumbs: [homeCrumb, { label: "Pricing", href: "/pricing" }],
  heading: {
    eyebrow: "Pricing",
    title: "Simple monthly pricing",
    intro:
      "Pick the coverage that fits your volume. Every plan includes onboarding, playbooks, QA and a weekly report.",
  },
  plansTitle: "Plans",
  planLabels: { features: "What's included" },
  notesTitle: "Good to know",
  notes: [
    "Plans are prepaid monthly in USD.",
    "Start with a 30-day paid pilot so you can see the work before committing.",
    "Developer and automation work is scoped and quoted separately.",
    "Final pricing depends on channels, volume and coverage hours. We confirm it in writing after the discovery call.",
  ],
  faqIntro: {
    eyebrow: "FAQ",
    title: "Pricing questions",
  },
  cta: {
    title: "Not sure which plan fits?",
    description:
      "Tell us about your channels and volume on a 20-minute call and we'll recommend the right setup.",
    primaryCta: {
      label: "Book a 20-minute call",
      href: "/contact",
      variant: "primary",
      booking: true,
    },
  },
};

// Founders: edit prices and features here.
export const pricingPlans: PricingPlan[] = [
  {
    id: "support-desk",
    name: "Support Desk",
    tagline: "Shared team",
    price: "From $600",
    priceNote: "per month",
    description:
      "Our shared desk works your queue during an agreed weekday window, alongside other clients' queues.",
    features: [
      "One brand, one queue",
      "Agreed weekday coverage window",
      "Lead agent plus shared-desk backup",
      "Works inside your helpdesk",
      "Playbooks and escalation limits in writing",
      "QA on sampled tickets",
      "Weekly report",
    ],
    cta: {
      label: "Book a call",
      href: "/contact",
      variant: "secondary",
      booking: true,
    },
  },
  {
    id: "dedicated-seat",
    name: "Dedicated Seat",
    tagline: "Your own agent",
    price: "From $600",
    priceNote: "per month",
    description:
      "A named agent who works only on your account, with a trained backup for leave and sick days.",
    features: [
      "Named agent who works only for you",
      "A full shift reserved for your account",
      "Named backup trained on your account",
      "Email, chat, SMS and social DMs",
      "QA on sampled tickets",
      "Weekly report and review call",
      "Starts with a 30-day paid pilot",
    ],
    highlighted: true,
    cta: {
      label: "Book a call",
      href: "/contact",
      variant: "primary",
      booking: true,
    },
  },
  {
    id: "extended-coverage",
    name: "Extended Coverage",
    tagline: "Reserved hours",
    price: "$760",
    priceNote: "per month for 200 reserved hours",
    description:
      "Reserved hours for longer coverage windows, evenings or weekends.",
    features: [
      "200 reserved hours each month",
      "Longer or out-of-hours coverage, agreed with you",
      "Named primary and trained backup",
      "QA on sampled tickets",
      "Weekly report",
    ],
    cta: {
      label: "Book a call",
      href: "/contact",
      variant: "secondary",
      booking: true,
    },
  },
  {
    id: "car-wash-desk",
    name: "Car Wash AI + Human Desk",
    tagline: "For car washes",
    price: "From $600",
    priceNote: "per site per month",
    description:
      "An AI front desk answers every call, and our team handles saves, billing follow-up, claims intake and reviews.",
    features: [
      "Every call and message answered",
      "Membership cancellation saves",
      "Failed-payment follow-up",
      "Damage-claim intake and review replies",
      "Weekly owner report",
      "14-day pilot available",
    ],
    cta: {
      label: "Get a free missed-call audit",
      href: contactTopicHref("audit"),
      variant: "secondary",
    },
  },
];

// Shown under the plan cards so the two $600 plans don't read as duplicates.
export const planComparison: PlanComparison = {
  intro: {
    eyebrow: "Compare",
    title: "Support Desk or Dedicated Seat?",
    intro:
      "Both start from $600/month and include playbooks, QA and a weekly report. The difference is who works on your account and how much of their time is yours.",
  },
  planIds: ["support-desk", "dedicated-seat"],
  rows: [
    {
      label: "Who works on your account",
      icon: "Users",
      values: [
        "A lead agent from our shared desk, trained on your playbook",
        "One named agent who learns your brand, products and customers",
      ],
    },
    {
      label: "Reserved hours",
      icon: "Clock",
      values: [
        "No hours reserved: your queue is worked within an agreed weekday window",
        "A full shift reserved for your account every working day",
      ],
    },
    {
      label: "Exclusivity",
      icon: "Lock",
      values: [
        "Shared: the same agents also handle other clients' queues",
        "Exclusive: your agent doesn't work for any other client",
      ],
    },
    {
      label: "Backup cover",
      icon: "UserCheck",
      values: [
        "Covered by the shared desk during leave and sick days",
        "A named backup, already trained on your account",
      ],
    },
    {
      label: "Channels",
      icon: "Inbox",
      values: ["One brand, one queue", "Email, chat, SMS and social DMs"],
    },
    {
      label: "Best for",
      icon: "Target",
      values: [
        "Steady, predictable volume during business hours",
        "Growing volume, or brands that want one person who knows them well",
      ],
    },
  ],
};
