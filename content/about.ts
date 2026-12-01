import type {
  CtaBannerContent,
  FeatureItem,
  Founder,
  InnerPage,
  SectionIntro,
} from "@/types/content";
import { homeCrumb } from "@/content/site";

export const aboutPage: InnerPage & {
  mission: SectionIntro;
  foundersIntro: SectionIntro;
  howWeWorkIntro: SectionIntro;
  teamIntro: SectionIntro;
  teamPointsTitle: string;
  teamPoints: string[];
  standardsIntro: SectionIntro;
  careersCta: CtaBannerContent;
} = {
  meta: {
    title: "About us",
    description:
      "Virtual Assist Club is a managed support and back-office team in Dhaka, Bangladesh, run by founders Reza and Risal for businesses in the US and UK.",
    path: "/about",
  },
  breadcrumbs: [homeCrumb, { label: "About", href: "/about" }],
  heading: {
    eyebrow: "About",
    title: "A support team you can rely on",
    intro:
      "Virtual Assist Club provides virtual assistants for customer support, back-office and admin work for businesses in the US and UK, with an experienced team based in Dhaka, Bangladesh. Weekday, weekend or 24/7 coverage.",
  },
  mission: {
    eyebrow: "Our mission",
    title: "Give growing businesses support they don't have to worry about",
    intro:
      "Business owners shouldn't spend their evenings in the inbox. We give them a managed team with clear processes, written limits and honest reporting, so customers are looked after and owners stay in control.",
  },
  foundersIntro: {
    eyebrow: "Founders",
    title: "Who runs Virtual Assist Club",
  },
  howWeWorkIntro: {
    eyebrow: "How we work",
    title: "People first, backed by good process",
  },
  teamIntro: {
    eyebrow: "Our team",
    title: "Based in Dhaka, working on your hours",
    intro:
      "Our team works rostered shifts in Dhaka, so we can offer weekday, weekend or 24/7 coverage on US and UK hours.",
  },
  teamPointsTitle: "What every agent brings",
  teamPoints: [
    "Strong written English and a calm, professional tone",
    "Trained on your products, policies and tools before go-live",
    "Team leads who review quality and coach agents every week",
    "TODO: confirm current team size",
  ],
  standardsIntro: {
    eyebrow: "Quality and security",
    title: "Standards we hold ourselves to",
  },
  careersCta: {
    title: "Want to join the team?",
    description: "We hire customer support agents and team leads in Dhaka.",
    primaryCta: {
      label: "See open roles",
      href: "/careers",
      variant: "primary",
    },
  },
};

export const founders: Founder[] = [
  {
    name: "Reza",
    role: "Co-Founder: sales, clients, staffing and finance",
    bio: [
      "TODO: Reza's bio (background, experience and what Reza looks after day to day).",
    ],
    // TODO: add Reza's photo to /public/images and set `image`.
    imageAlt: "Portrait of Reza, Co-Founder of Virtual Assist Club",
  },
  {
    name: "Risal",
    role: "Co-Founder: technology, systems and automation",
    bio: [
      "Risal leads technology, systems and automation at Virtual Assist Club and is also Tech Co-Founder & CTO of Virtual Super Host.",
      "TODO: rest of Risal's bio (background and experience).",
    ],
    // TODO: add Risal's photo to /public/images and set `image`.
    imageAlt: "Portrait of Risal, Co-Founder of Virtual Assist Club",
  },
];

export const howWeWork: FeatureItem[] = [
  {
    title: "Playbooks before go-live",
    description:
      "We document your policies, tone and common answers with you, so every reply is consistent.",
    icon: "BookOpen",
  },
  {
    title: "Clear limits in writing",
    description:
      "Refund, replacement and escalation limits are agreed up front. Anything above them comes to you.",
    icon: "FileCheck",
  },
  {
    title: "Start small, then expand",
    description:
      "We go live on one queue, check quality closely, and add channels once you're confident.",
    icon: "TrendingUp",
  },
  {
    title: "Weekly reporting",
    description:
      "You see volumes, recurring issues and QA results every week, with suggestions to reduce repeat contacts.",
    icon: "ChartColumn",
  },
];

export const standards: FeatureItem[] = [
  {
    title: "Named primary and trained backup",
    description: "Continuity of service, even when someone is on leave.",
    icon: "Users",
  },
  {
    title: "QA on sampled tickets",
    description: "Weekly review of accuracy, tone and policy compliance.",
    icon: "ClipboardCheck",
  },
  {
    title: "MFA and least-privilege access",
    description:
      "Every account protected, with only the access each task needs.",
    icon: "ShieldCheck",
  },
  {
    title: "No card numbers, ever",
    description:
      "We never ask for, store or enter customer payment card details.",
    icon: "CreditCard",
  },
];
