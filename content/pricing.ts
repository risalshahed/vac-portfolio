import type {
  CtaBannerContent,
  DetailGroupsContent,
  InnerPage,
  PlanComparison,
  PlansAtAGlance,
  PricingPlan,
  SectionIntro,
} from "@/types/content";
import { contactTopicHref } from "@/content/contact";
import { trustIntro } from "@/content/home";
import { homeCrumb } from "@/content/site";

export const pricingPage: InnerPage & {
  plansTitle: string;
  planLabels: { features: string };
  laborNote: string;
  additionalServicesNote: string;
  weekendIntro: SectionIntro;
  trustIntro: SectionIntro;
  faqIntro: SectionIntro;
  cta: CtaBannerContent;
} = {
  meta: {
    title: "Pricing",
    description:
      "Hourly virtual assistant pricing: Shared VA from $2.80/hr, Dedicated VA from $3.70/hr, 24/7 coverage at $3.70/hr, plus weekend plans. Prepaid monthly in USD.",
    path: "/pricing",
  },
  breadcrumbs: [homeCrumb, { label: "Pricing", href: "/pricing" }],
  heading: {
    eyebrow: "Pricing",
    title: "Simple hourly pricing",
    intro:
      "You pay for reserved VA time, not per ticket or per task. Weekday, weekend or 24/7 coverage. Every plan includes onboarding, a written playbook, QA and a weekly report.",
  },
  plansTitle: "Plans",
  planLabels: { features: "What's included" },
  laborNote:
    "Rates are for labor only. Software, tools, subscriptions and other third-party costs are billed separately or paid by the client.",
  additionalServicesNote:
    "Additional services (sales support and marketing operations) are billed at the same Shared VA or Dedicated VA hourly rates.",
  weekendIntro: {
    eyebrow: "Weekend support",
    title: "Weekend plans",
    intro:
      "For clients who want weekend cover on its own. Weekend rates are about 20% above weekday rates. 24/7 Coverage already includes weekend hours, so these rates apply only when you buy weekends on their own.",
  },
  trustIntro: {
    ...trustIntro,
    intro:
      "Low rates don't mean cutting corners. Here's how we protect your customers and your systems on every plan.",
  },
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

const bookCta = (variant: "primary" | "secondary") => ({
  label: "Book a call",
  href: "/contact",
  variant,
  booking: true,
});

// Founders: edit rates and features here.
export const pricingPlans: PricingPlan[] = [
  {
    id: "shared-va",
    name: "Shared VA",
    tagline: "Shared team",
    price: "From $2.80",
    priceNote: "per hour",
    priceDetail: "Minimum 8 hrs/day × 22 days = 176 hrs ≈ $493/month",
    description:
      "A trained team that also works other clients' queues, led by a named lead agent with a backup.",
    features: [
      "One agreed window of at least 8 hrs a day, Monday to Friday",
      "Billed as 22 days a month",
      "First reply within 1 hour during the window",
      "Missed calls and voicemails returned within the first-reply time",
      "Named lead agent with a backup",
    ],
    cta: bookCta("secondary"),
  },
  {
    id: "dedicated-va",
    name: "Dedicated VA",
    tagline: "Your own VA",
    price: "From $3.70",
    priceNote: "per hour",
    priceDetail: "Minimum 8 hrs/day × 22 days = 176 hrs ≈ $651/month",
    description:
      "One named VA who works only for you, with a trained backup for leave.",
    features: [
      "One shift of at least 8 hrs a day, Monday to Friday",
      "Billed as 22 days a month",
      "First reply within 15 minutes",
      "Handles live chat and calls",
      "Trained backup for leave",
      "Starts with a 30-day paid pilot",
    ],
    highlighted: true,
    cta: bookCta("primary"),
  },
  {
    id: "coverage-24-7",
    name: "24/7 Coverage",
    tagline: "Shared team, 24/7",
    price: "$3.70",
    priceNote: "per hour",
    priceDetail:
      "Minimum 8 hrs/day, any hours, 7 days a week: about 243 hrs ≈ $900/month. Full 24/7 (about 730 hrs) ≈ $2,701/month.",
    description:
      "A shared team on rostered shifts, including nights and weekends.",
    features: [
      "At least 8 hrs a day, at any hours you choose",
      "7 days a week, weekend hours included",
      "First reply within 1 hour during covered hours",
      "Missed calls and voicemails returned within the first-reply time",
    ],
    cta: bookCta("secondary"),
  },
  {
    id: "dedicated-24-7",
    name: "Dedicated 24/7",
    tagline: "Named VAs, 24/7",
    price: "Custom quote",
    priceDetail: "Agreed per client after a discovery call",
    description: "Named VAs who work only for you, on rotating shifts.",
    features: [
      "Coverage and minimum agreed per client",
      "First-reply time agreed per client",
      "Handles live chat and calls",
    ],
    cta: bookCta("secondary"),
  },
];

export const weekendPlans: PricingPlan[] = [
  {
    id: "weekend-shared",
    name: "Weekend Shared",
    tagline: "Shared weekend team",
    price: "$3.40",
    priceNote: "per hour",
    priceDetail:
      "Minimum 8 hrs per weekend (for example 4h Sat + 4h Sun): $27.20 per weekend, about $118/month",
    description: "A shared weekend team for messages and routine requests.",
    features: [
      "Email, website chat messages and social DMs. No phone calls.",
      "First reply within 2 hours, inside the agreed window",
      "Order status and tracking",
      "Return and exchange intake",
      "Booking changes and cancellations within your written rules",
      "Review monitoring, and logging anything urgent for you",
      "Monday handover report",
    ],
    cta: bookCta("secondary"),
  },
  {
    id: "weekend-dedicated",
    name: "Weekend Dedicated",
    tagline: "Named weekend VA",
    price: "$4.50",
    priceNote: "per hour",
    priceDetail:
      "Minimum 16 hrs per weekend (8h Sat + 8h Sun): $72 per weekend, about $312/month",
    description: "One named weekend VA with a backup.",
    features: [
      "Live chat, phone calls, SMS, email and social DMs",
      "First reply within 15 minutes",
      "Everything in Weekend Shared",
      "Missed-call callbacks",
      "Membership cancellation saves (car washes, gyms, salons)",
      "Review replies",
      "Escalation to your on-call contact",
      "Monday handover report",
    ],
    highlighted: true,
    cta: bookCta("primary"),
  },
];

export const weekendDetails: DetailGroupsContent = {
  intro: {
    eyebrow: "Weekend support",
    title: "How weekend cover works",
  },
  groups: [
    {
      title: "Both weekend plans include",
      items: [
        "A short Monday handover report: volume, what was resolved and what is waiting for you",
        "Billing by the weekend rather than a fixed monthly amount, because some months have five weekends",
        "Prepaid monthly, like our other plans",
        "US and UK public holidays at the weekend rate, agreed in advance",
      ],
    },
    {
      title: "Not included on weekends",
      marker: "escalate",
      items: [
        "Refunds or credits above your written limit. These wait until Monday unless you name an on-call contact.",
        "New setup work, automations or tool changes.",
        "Outbound sales campaigns, bookkeeping and project work. These are weekday work.",
      ],
    },
  ],
};

export const plansAtAGlance: PlansAtAGlance = {
  intro: {
    eyebrow: "Plans at a glance",
    title: "Who works on your account, and when",
    intro:
      "Every plan is a labor fee for human virtual assistants. No AI tools are included.",
  },
  planLabel: "Plan and rate",
  columns: [
    { label: "Who works on the account", icon: "Users" },
    { label: "Coverage and minimum", icon: "CalendarClock" },
    { label: "First reply", icon: "Clock" },
  ],
  rows: [
    {
      plan: "Shared VA",
      rate: "$2.80/hr",
      values: [
        "A trained team that also works other clients' queues, led by a named lead agent with a backup",
        "One agreed window of at least 8 hrs a day, Monday to Friday, billed as 22 days a month",
        "Within 1 hour during the window",
      ],
    },
    {
      plan: "Dedicated VA",
      rate: "$3.70/hr",
      values: [
        "One named VA who works only for the client, with a trained backup for leave",
        "One shift of at least 8 hrs a day, Monday to Friday, billed as 22 days a month",
        "Within 15 minutes; handles live chat and calls",
      ],
    },
    {
      plan: "24/7 Coverage",
      rate: "$3.70/hr",
      values: [
        "A shared team on rostered shifts, including nights and weekends",
        "At least 8 hrs a day, at any hours the client chooses, 7 days a week",
        "Within 1 hour during covered hours",
      ],
    },
    {
      plan: "Dedicated 24/7",
      rate: "Custom quote",
      values: [
        "Named VAs who work only for the client, on rotating shifts",
        "Agreed per client after a discovery call",
        "Agreed per client",
      ],
    },
    {
      plan: "Weekend Shared",
      rate: "$3.40/hr",
      values: [
        "A shared weekend team",
        "At least 8 hrs per weekend (Saturday and Sunday)",
        "Within 2 hours during the window",
      ],
    },
    {
      plan: "Weekend Dedicated",
      rate: "$4.50/hr",
      values: [
        "One named weekend VA with a backup",
        "At least 16 hrs per weekend (8h Saturday + 8h Sunday)",
        "Within 15 minutes",
      ],
    },
  ],
};

// Shared VA vs Dedicated VA, the two most common weekday choices.
export const planComparison: PlanComparison = {
  intro: {
    eyebrow: "Compare",
    title: "Shared VA or Dedicated VA?",
    intro:
      "Both include onboarding, a written playbook, QA and a weekly report. The difference is who works on your account, how fast they reply and whether they answer live calls.",
  },
  planIds: ["shared-va", "dedicated-va"],
  rows: [
    {
      label: "Rate",
      icon: "CreditCard",
      values: ["$2.80/hr, about $493/month", "$3.70/hr, about $651/month"],
    },
    {
      label: "Who works on your account",
      icon: "Users",
      values: [
        "A trained team that also works other clients' queues, led by a named lead agent with a backup",
        "One named VA who works only for you, with a trained backup for leave",
      ],
    },
    {
      label: "Coverage",
      icon: "CalendarClock",
      values: [
        "One agreed window of at least 8 hrs a day, Monday to Friday",
        "One shift of at least 8 hrs a day, Monday to Friday",
      ],
    },
    {
      label: "First reply",
      icon: "Clock",
      values: ["Within 1 hour during the window", "Within 15 minutes"],
    },
    {
      label: "Phone calls",
      icon: "PhoneCall",
      values: [
        "Missed calls and voicemails returned within the first-reply time",
        "Live calls and live chat answered",
      ],
    },
  ],
};

export const planDetails: DetailGroupsContent = {
  intro: {
    eyebrow: "What you're paying for",
    title: "What each plan includes",
    intro:
      "Every plan is a labor fee for human virtual assistants. No AI tools are included.",
  },
  groups: [
    {
      title: "How hours and billing work",
      items: [
        "Rates are per hour of reserved time, not per ticket or per task.",
        "The coverage window is agreed in writing, in your time zone, before go-live.",
        "Plans are prepaid monthly in USD. Unused hours don't carry over, because the VA's time is reserved for you.",
        "Extra hours outside the agreed window are billed at the same hourly rate, and only when you approve them in advance.",
        "US and UK public holidays are billed at the weekend rate when you want cover on those days.",
        "Only Dedicated plans answer live calls. On shared plans, the VA returns missed calls and voicemails within the first-reply time.",
        "Start with a 30-day paid pilot so you can see the work before committing.",
      ],
    },
    {
      title: "Every plan includes",
      items: [
        "Onboarding and a written playbook agreed with you",
        "Written escalation and refund limits",
        "Work inside your own tools",
        "QA on a sample of conversations every week",
        "A weekly report on volume, recurring issues and escalations",
      ],
    },
    {
      title: "Work a VA can do",
      items: [
        "Any task done on a computer or phone that follows a written process",
        "Customer support by email, chat and DMs",
        "Order and booking changes",
        "CRM updates and data entry",
        "Review replies, scheduling and research",
        "Admin: email and calendar, lead lists, social media scheduling, bookkeeping support and document prep",
      ],
    },
    {
      title: "Not included in any plan",
      marker: "escalate",
      items: [
        "Software, subscriptions, phone numbers, call minutes, SMS credits and AI tools. You pay for these directly.",
        "Developer or automation build work. This is quoted separately.",
        "Decisions above your written limits, such as large refunds, credits or policy exceptions.",
        "Professional advice that needs a license (legal, medical, financial or tax).",
        "Taking, storing or entering customer card numbers.",
        "Work outside the agreed scope or hours without written approval.",
      ],
    },
    {
      title: "What you provide",
      items: [
        "Access to the tools and accounts the VA will use",
        "Input on the playbook during onboarding",
        "One contact for escalations",
      ],
    },
  ],
};

export const carWashDesk: DetailGroupsContent = {
  intro: {
    eyebrow: "For car washes",
    title: "Car Wash VA Desk",
    intro:
      "Human VAs only, priced at the standard Shared, Dedicated or 24/7 rates.",
  },
  groups: [
    {
      title: "What the desk handles",
      items: [
        "Messages answered and missed calls returned during covered hours",
        "Membership cancellation saves",
        "Failed-payment follow-up",
        "Damage-claim intake",
        "Review replies",
        "A weekly owner report",
      ],
    },
    {
      title: "Calls and coverage",
      items: [
        "Live call answering needs a Dedicated plan",
        "Calls outside covered hours go to your site's voicemail and get a callback in the next shift",
        "Or choose 24/7 coverage instead",
      ],
    },
  ],
  cta: {
    label: "Get a free missed-call audit",
    href: contactTopicHref("audit"),
    variant: "secondary",
  },
};
