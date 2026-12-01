import type {
  InnerPage,
  Role,
  RoleLabels,
  SectionIntro,
} from "@/types/content";
import { homeCrumb, site } from "@/content/site";
import { mailtoHref } from "@/lib/utils";

/** Subject line for applications; with no role it shows the [Role] placeholder. */
export const applySubject = (role = "[Role]") => {
  return `Application: ${role} – [Your name]`;
};

/** Email link with the subject line already filled in. */
export const applyHref = (role?: string) => {
  return mailtoHref(site.email, applySubject(role));
};

export const careersPage: InnerPage & {
  whyJoinIntro: SectionIntro;
  whyJoin: string[];
  rolesIntro: SectionIntro;
  roleLabels: RoleLabels;
  requirementsIntro: SectionIntro;
  requirements: string[];
  applyIntro: SectionIntro;
  applySteps: string[];
  applySubjectLabel: string;
  applyLabel: string;
} = {
  meta: {
    title: "Careers",
    description:
      "Join Virtual Assist Club in Dhaka. We hire customer support agents and QA team leads to support businesses in the US and UK on evening and night shifts.",
    path: "/careers",
  },
  breadcrumbs: [homeCrumb, { label: "Careers", href: "/careers" }],
  heading: {
    eyebrow: "Careers",
    title: "Build a career in international customer support",
    intro:
      "We're a Dhaka-based team running customer support and back-office operations for businesses in the US and UK. We train you properly, give you clear processes, and help you grow.",
  },
  whyJoinIntro: {
    title: "Why work with us",
  },
  whyJoin: [
    "Work with real businesses in the US and UK",
    "Structured training, written playbooks and weekly coaching",
    "A clear path from agent to QA and team lead",
    "TODO: confirm benefits (salary range, bonuses, work-from-home or office, leave)",
  ],
  rolesIntro: {
    title: "Roles we hire for",
  },
  roleLabels: {
    responsibilities: "What you'll do",
    apply: "Apply for this role",
  },
  requirementsIntro: {
    title: "What we look for",
  },
  requirements: [
    "Strong written English: clear, polite and accurate",
    "Reliable internet and a quiet place to work",
    "Able to work evening and night shifts in Dhaka time",
    "Comfortable learning new tools quickly",
    "Calm under pressure and careful with details",
  ],
  applyIntro: {
    title: "How to apply",
    intro:
      "Email us your CV and a short note about why you'd be a good fit. The buttons on this page fill in the subject line for you; just add your name.",
  },
  applySteps: [
    `Email your CV to ${site.email}`,
    "Use the subject line below, with the role you're applying for and your name",
    "Include a few lines about your customer support experience and your written English",
  ],
  applySubjectLabel: "Subject line",
  applyLabel: "Email your application",
};

export const roles: Role[] = [
  {
    title: "Customer Support Agent",
    summary:
      "Answer customers by email, chat, SMS and phone for US and UK businesses, following each client's playbook.",
    responsibilities: [
      "Reply to customer messages clearly, accurately and on time",
      "Handle orders, returns, bookings and billing questions within agreed limits",
      "Escalate issues to the client with full context",
      "Keep tickets, notes and records tidy",
    ],
  },
  {
    title: "QA / Team Lead",
    summary:
      "Keep quality high across client accounts and coach a team of support agents.",
    responsibilities: [
      "Review sampled tickets for accuracy, tone and policy",
      "Coach agents and run weekly feedback sessions",
      "Maintain playbooks and written procedures",
      "Prepare weekly client reports and manage rosters",
    ],
  },
];
