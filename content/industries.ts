import type {
  CtaBannerContent,
  Industry,
  InnerPage,
  SectionIntro,
} from "@/types/content";
import { contactTopicHref } from "@/content/contact";
import { homeCrumb, vshNote, vshUrl } from "@/content/site";

export const industriesPage: InnerPage = {
  meta: {
    title: "Industries we serve",
    description:
      "Managed customer support for Shopify and ecommerce brands and US car washes, backed by our team's 24/7 guest communication work for short-term rental hosts.",
    path: "/industries",
  },
  heading: {
    eyebrow: "Industries",
    title: "Support teams built around how your business runs",
    intro:
      "Every industry has its own rhythm of questions, problems and busy hours. We set up playbooks for yours, work inside your tools, and keep the decisions that matter with you.",
  },
  breadcrumbs: [homeCrumb, { label: "Industries", href: "/industries" }],
};

export const industryLabels = {
  navLabel: "Industries on this page",
  problem: "Sound familiar?",
  weHandle: "What we handle",
  staysWithYou: "What stays with you",
};

export const industriesCta: CtaBannerContent = {
  title: "Run a different kind of business?",
  description:
    "If your customers message, call and email about orders, bookings or billing, we can probably help. Tell us how your support works today.",
  primaryCta: {
    label: "Book a 20-minute call",
    href: "/contact",
    variant: "primary",
    booking: true,
  },
  secondaryCta: {
    label: "See our services",
    href: "/services",
    variant: "secondary",
  },
};

export const industriesIntro: SectionIntro = {
  eyebrow: "Who we work with",
  title: "Built for ecommerce brands and car washes",
  intro:
    "We focus on a small number of industries so our team knows the work before day one.",
};

// Order matters: rendered top to bottom on /industries and left to right on the home page.
export const industries: Industry[] = [
  {
    id: "ecommerce",
    name: "Ecommerce and Shopify brands",
    shortName: "Ecommerce",
    summary:
      "We own your support inbox: order status, delivery issues, returns and replacements within your policy, with a weekly report on what keeps coming up.",
    problem:
      '"Where\'s my order?" emails pile up, returns get answered late, and every hour spent in the helpdesk is an hour not spent growing the brand. Hiring and training an in-house team is slow, and coverage falls apart the moment someone is off.',
    weHandle: [
      "Order status and tracking questions",
      "Delivery exceptions: lost, late, damaged or returned-to-sender parcels",
      "Returns and exchange intake, following your returns policy",
      "Replacements and refunds within the limits you set in writing",
      "Pre-sale questions about products, sizing and shipping",
      "Tagging, macros and tidy ticket handling inside your helpdesk (Gorgias, Zendesk, Gmail and others)",
      "A weekly report on ticket volume, recurring issues and what to fix upstream",
    ],
    staysWithYou: [
      "Refunds or replacements above your agreed limit",
      "Chargebacks, fraud concerns and payment disputes",
      "Legal threats, press and influencer enquiries",
      "Supplier and warehouse decisions",
      "Policy changes and exceptions to policy",
    ],
    cta: {
      label: "Book a call",
      href: "/contact",
      variant: "primary",
      booking: true,
    },
    icon: "ShoppingBag",
  },
  {
    id: "car-wash",
    name: "Car washes and detailers",
    shortName: "Car wash",
    summary:
      "Every call and message answered, membership cancellations saved where possible, failed payments followed up, and a weekly owner report.",
    problem:
      "The phone rings while the team is busy on the line, members cancel because nobody offered a pause, failed payments sit unchased, and Google reviews go unanswered. Each one is revenue walking out the door.",
    weHandle: [
      "Every call, text and web message answered, with an AI front desk for volume and our human team for follow-up",
      "Membership cancellation saves: pause and downgrade offers before a member leaves",
      "Billing questions and failed-payment follow-up",
      "Damage-claim intake: photos, details and timeline collected and passed to you",
      "Google review replies in your voice",
      "Membership, plan and hours questions",
      "A weekly owner report: calls, saves, payment recoveries, claims and reviews",
    ],
    staysWithYou: [
      "Damage-claim decisions and payouts",
      "Refunds and credits above your agreed limit",
      "Pricing and membership plan changes",
      "Staff, equipment and on-site issues",
      "Anything involving legal or insurance matters",
    ],
    cta: {
      label: "Get a free missed-call audit",
      href: contactTopicHref("audit"),
      variant: "primary",
    },
    secondaryCta: {
      label: "Book a call",
      href: "/contact",
      variant: "secondary",
      booking: true,
    },
    icon: "Car",
  },
  {
    id: "short-term-rentals",
    name: "Short-term rentals and hospitality",
    shortName: "Short-term rentals",
    label: "Our experience",
    isExperience: true,
    summary:
      "Our team runs 24/7 rostered guest communication and back-office support for hosts on Airbnb, Booking.com and other channels, through our sister company Virtual Super Host.",
    problem:
      "Guests message at all hours, across several booking channels, and expect fast, accurate answers. Hosts need someone who can calm a guest at 3am, coordinate the cleaner and keep every calendar in sync.",
    weHandle: [
      "Guest messaging and calls, 24/7, on rostered shifts",
      "Check-in and check-out questions and access instructions",
      "Issue escalation to hosts, cleaners and maintenance",
      "Review replies and post-stay follow-up",
      "Booking coordination across Airbnb, Booking.com and other channels",
    ],
    staysWithYou: [
      "Refunds, compensation and booking cancellations",
      "Damage and security deposit decisions",
      "Pricing and listing changes",
      "Emergencies that need someone on site",
    ],
    cta: {
      label: "Visit Virtual Super Host",
      href: vshUrl,
      external: true,
      variant: "secondary",
    },
    note: vshNote,
    icon: "Building2",
  },
];
