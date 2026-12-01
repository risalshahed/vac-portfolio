import type {
  CaseStudy,
  Cta,
  CtaBannerContent,
  InnerPage,
  NavLink,
  SectionIntro,
} from "@/types/content";
import { homeCrumb, vshNote } from "@/content/site";

export const portfolioCrumb: NavLink = {
  label: "Portfolio",
  href: "/portfolio",
};

export const portfolioPage: InnerPage & {
  deliveredNote: string;
  listTitle: string;
  moreIntro: SectionIntro;
} = {
  meta: {
    title: "Portfolio",
    description:
      "Case studies from our team's work: 24/7 guest communication, back-office support and multi-platform booking sync for short-term rental operations.",
    path: "/portfolio",
  },
  heading: {
    eyebrow: "Portfolio",
    title: "Work our team has delivered",
    intro:
      "Round-the-clock guest communication, back-office support and the systems behind them. The same people, processes and standards now run support for ecommerce brands and car washes.",
  },
  breadcrumbs: [homeCrumb, portfolioCrumb],
  deliveredNote: vshNote,
  listTitle: "Case studies",
  moreIntro: {
    eyebrow: "Portfolio",
    title: "More from our team",
  },
};

export const caseStudyLabels = {
  defaultEyebrow: "Case study",
  context: "Context",
  challenge: "The challenge",
  approach: "What the team did",
  result: "Result",
  stack: "Stack and tools",
  atAGlance: "At a glance",
  tags: "Areas",
  readMore: "Read the case study",
  back: "All case studies",
};

/** Sidebar CTA on every case-study page. */
export const caseStudyCta: { title: string; description: string; cta: Cta } = {
  title: "Want this team on your support?",
  description:
    "The same people and playbook-driven way of working now run inboxes, calls and back office for ecommerce brands and car washes.",
  cta: {
    label: "Book a 20-minute call",
    href: "/contact",
    variant: "primary",
    booking: true,
  },
};

export const portfolioCta: CtaBannerContent = {
  title: "Put an experienced team on your support",
  description:
    "Tell us how your inbox, phones and back office run today. We'll show you how we'd take them over, with clear playbooks and escalation limits.",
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

export const caseStudies: CaseStudy[] = [
  {
    slug: "str-guest-communication",
    title: "24/7 guest communication for short-term rental hosts",
    summary:
      "A rostered team answering guest messages and calls around the clock across Airbnb, Booking.com and other channels.",
    metaDescription:
      "How our team runs 24/7 rostered guest messaging and calls for short-term rental hosts across Airbnb, Booking.com and other channels, with playbooks and QA.",
    icon: "MessagesSquare",
    context: [
      "Short-term rental hosts receive guest messages and calls at every hour, from several booking channels at once.",
      "Through Virtual Super Host, our team took over guest communication for hosts.",
      "TODO: confirm number of hosts and properties supported.",
    ],
    problem:
      "Guests expect fast, accurate replies before, during and after their stay, including late at night. Slow or inconsistent answers lead to poor reviews, refund requests and stressed hosts.",
    approach: [
      "Set up 24/7 rostered shifts with a named team and trained backups",
      "Wrote property-level playbooks: check-in steps, house rules, local information and FAQs",
      "Handled guest messages and calls across Airbnb, Booking.com and other channels in one workflow",
      "Agreed clear escalation paths to hosts, cleaners and maintenance",
      "Ran QA on sampled conversations and shared regular reports with hosts",
    ],
    outcome: [
      "TODO: confirm results (e.g. typical response time, review scores, coverage hours, length of engagement).",
    ],
    tags: ["Short-term rentals", "Guest communication", "24/7 coverage"],
    deliveredVia: vshNote,
    featured: true,
  },
  {
    slug: "str-back-office",
    title: "Back-office support for short-term rental operations",
    summary:
      "The admin behind smooth stays: booking coordination, cleaner scheduling, reviews and data upkeep.",
    metaDescription:
      "How our team handles back-office work for short-term rental hosts: booking changes, cleaner scheduling, maintenance follow-up, review replies and records.",
    icon: "ClipboardList",
    context: [
      "Behind every smooth stay is a lot of admin.",
      "Through Virtual Super Host, our team supports hosts with the back-office work that keeps listings and operations running.",
      "TODO: confirm scope and number of properties supported.",
    ],
    problem:
      "Bookings, cleaning schedules, maintenance requests and reviews come from different places. When they aren't kept in order, things get missed and guests notice.",
    approach: [
      "Coordinated bookings, changes and cancellations across channels",
      "Scheduled cleaners and followed up on maintenance issues",
      "Replied to guest reviews and flagged recurring problems to hosts",
      "Kept property information, records and spreadsheets up to date",
      "Documented each task as a written procedure so any team member could pick it up",
    ],
    outcome: [
      "TODO: confirm results (e.g. tasks handled per week, hours saved for hosts, length of engagement).",
    ],
    tags: ["Short-term rentals", "Back office", "Operations"],
    deliveredVia: vshNote,
  },
  {
    slug: "booking-sync",
    title: "Multi-platform booking sync",
    summary:
      "An internal tool that keeps availability in step across booking channels, with the PMS as the single source of truth.",
    metaDescription:
      "The internal tool our team built to keep short-term rental availability in sync across booking channels, with the AirHost PMS as the single source of truth.",
    label: "Internal operations tool",
    icon: "CalendarSync",
    context: [
      "Hosts listing on several channels risk double bookings whenever calendars drift out of sync.",
      "Our team built an internal sync tool so day-to-day operations could rely on one accurate calendar.",
    ],
    problem:
      "Availability changes in one place didn't always reach the others quickly or reliably. Each double booking means a cancelled guest, a penalty risk and a lot of manual clean-up for the team.",
    approach: [
      "Made the AirHost PMS the single source of truth for availability",
      "Synced availability to each channel using iCalendar blocks",
      "Added checks to catch and flag sync failures before they caused problems",
      "Gave the operations team a simple way to see sync status",
    ],
    outcome: [
      "TODO: confirm results (e.g. channels and properties synced, reduction in double bookings).",
    ],
    tags: ["Short-term rentals", "Automation", "Integrations"],
    stack: [
      "AirHost PMS",
      "iCalendar (ICS) feeds",
      "TODO: confirm remaining stack (language, hosting, scheduler)",
    ],
    deliveredVia: vshNote,
  },
];
