// Shared types for everything in content/*.ts

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type Cta = NavLink & {
  variant?: "primary" | "secondary" | "ghost";
  /** Points at site.bookingUrl when filled (falls back to href). */
  booking?: boolean;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  url: string;
  email: string;
  tagline: string;
  description: string;
  locale: string;
  address?: string;
  bookingUrl?: string;
  nav?: NavLink[];
  headerCta?: Cta;
  footerLinks?: NavLink[];
  socialLinks?: NavLink[];
};

export type PageMeta = {
  title: string;
  description: string;
  path: string;
};

/** Meta, h1 block and breadcrumb trail (Home first, current page last) for an inner page. */
export type InnerPage = {
  meta: PageMeta;
  heading: SectionIntro;
  breadcrumbs: NavLink[];
};

export type FeatureItem = {
  title: string;
  description: string;
  icon?: string; // lucide-react icon name
};

export type ProcessStep = {
  title: string;
  description: string;
  duration?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Service = {
  id: string;
  title: string;
  summary: string;
  included: string[];
  escalatedToYou: string[];
  outcomes: string[];
  icon?: string;
  note?: string;
};

export type Industry = {
  id: string; // used as the anchor on /industries
  name: string;
  shortName: string;
  label?: string; // e.g. "Our experience"
  isExperience?: boolean; // shown as experience rather than a sales target
  summary: string;
  problem: string;
  weHandle: string[];
  staysWithYou: string[];
  cta: Cta;
  secondaryCta?: Cta;
  /** Small print under the CTAs, e.g. the VSH delivery note. */
  note?: string;
  icon?: string;
};

/** Card on the home page that links to a section of /who-we-help (or elsewhere). */
export type IndustryCardItem = {
  id: string;
  name: string;
  summary: string;
  href: string;
  icon?: string;
};

/** Example industry in the "Who we help" grid. */
export type IndustryExample = {
  name: string;
  /** e.g. "Amazon, Etsy, eBay…" */
  examples?: string;
  /** Typical VA work for this industry. */
  work: string;
  note?: string;
  icon?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  /** 140–160 characters, used for the detail page's meta description. */
  metaDescription: string;
  /** Badge and eyebrow, e.g. "Internal operations tool". */
  label?: string;
  icon?: string;
  /** One sentence or short paragraph per item; each fully written or a whole "TODO: …". */
  context: string[];
  problem: string;
  approach: string[];
  /** Same rule as context. Hidden everywhere while every item is a TODO. */
  outcome: string[];
  tags: string[];
  stack?: string[];
  deliveredVia?: string;
  featured?: boolean;
};

export type PricingPlan = {
  id: string;
  name: string;
  /** Short badge that tells similar plans apart, e.g. "Shared team". */
  tagline?: string;
  price: string;
  priceNote?: string;
  /** Small print under the price, e.g. minimum hours and approximate monthly cost. */
  priceDetail?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: Cta;
};

/** Side-by-side comparison of two or more plans. */
export type PlanComparison = {
  intro: SectionIntro;
  /** Plan ids, in column order; each must exist in pricingPlans. */
  planIds: string[];
  /** One value per plan, in the same order as planIds. */
  rows: { label: string; icon?: string; values: string[] }[];
};

/** All plans in one table: one row per plan, one value per column. */
export type PlansAtAGlance = {
  intro: SectionIntro;
  /** Header for the first column, e.g. "Plan and rate". */
  planLabel: string;
  columns: { label: string; icon?: string }[];
  rows: { plan: string; rate: string; values: string[] }[];
};

/** A titled group of bullet lists, e.g. "Every plan includes". */
export type DetailGroup = {
  title: string;
  /** Optional sentence under the card title. */
  intro?: string;
  items: string[];
  marker?: "check" | "escalate" | "outcome";
  /** Optional small print under the list. */
  note?: string;
};

export type DetailGroupsContent = {
  intro: SectionIntro;
  groups: DetailGroup[];
  /** Optional small print under the cards. */
  note?: string;
  cta?: Cta;
};

export type Founder = {
  name: string;
  role: string;
  /** One sentence per item. Each item is fully written or a whole "TODO: …". */
  bio: string[];
  image?: string;
  imageAlt?: string;
};

export type Role = {
  title: string;
  summary: string;
  responsibilities: string[];
};

export type RoleLabels = {
  responsibilities: string;
  apply: string;
};

export type SelectOption = {
  value: string;
  label: string;
};

export type SectionIntro = {
  eyebrow?: string;
  title: string;
  intro?: string;
};

export type Hero = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  note?: string;
  visual?: HeroVisual;
};

export type HeroQueueChannel = "inbox" | "sms" | "reviews" | "orders" | "data";

export type HeroQueueStatus = "done" | "in-progress" | "escalated";

export type HeroQueueItem = {
  channel: HeroQueueChannel;
  label: string;
  task: string;
  /** Optional industry tag, e.g. "Online store". */
  tag?: string;
  status: HeroQueueStatus;
};

/** Illustrative "daily queue" card shown beside the home hero. */
export type HeroVisual = {
  ariaLabel: string;
  title: string;
  badge: string;
  items: HeroQueueItem[];
  statusLabels: Record<HeroQueueStatus, string>;
  report: {
    title: string;
    detail: string;
  };
};

export type Stat = {
  value: string;
  label: string;
};

export type CtaBannerContent = {
  title: string;
  description: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
};

export type ExperienceHighlight = {
  intro: SectionIntro;
  points: string[];
  stats: Stat[];
  note: string;
  cta: Cta;
};

export type LegalSection = {
  id: string;
  title: string;
  /** Each item fully written or a whole "TODO: …"; a section with none left is hidden. */
  paragraphs: string[];
};

/** Privacy, Terms and other plain-language legal pages. */
export type LegalPage = InnerPage & {
  /** Always shown: tells readers the page is still being reviewed. */
  notice: { title: string; description: string };
  sections: LegalSection[];
  contact: SectionIntro;
};

/** "What do you need?" option on the contact form. */
export type ContactTopicOption = SelectOption & {
  /** Short tag for the notification email subject, e.g. "Audit". */
  subjectTag: string;
};

/* Support playbook: how we handle Shopify support tickets. */

/** A list item, optionally with a bold lead-in, e.g. "Replacement:". */
export type MessageListItem = string | { lead: string; text: string };

export type MessageList = {
  /** Shown bold above the list, e.g. "How to return:". */
  heading?: string;
  ordered?: boolean;
  items: MessageListItem[];
};

/** A paragraph, or a list inside a message. */
export type MessageBlock = string | MessageList;

export type TicketMessage = {
  /** customer: incoming; agent: our reply; internal: escalation note; manager: the store's manager. */
  kind: "customer" | "agent" | "internal" | "manager";
  /** e.g. "Customer", "First reply (options)", "Internal escalation note". */
  label: string;
  /** When it happened, e.g. "After the item arrived". */
  context?: string;
  /** Bold first line, e.g. the escalation note header. */
  heading?: string;
  body: MessageBlock[];
  /** Sign-off lines, e.g. ["Best regards,", "VAC Customer Support Executive", "[Store Name]"]. */
  signature?: string[];
};

export type SupportTicket = {
  /** Used for tab and panel ids. */
  id: string;
  number: number;
  /** Short label for the tab, e.g. "Damaged item". */
  tabLabel: string;
  title: string;
  /** Short badge, e.g. "Escalation required". */
  tag: string;
  order: string;
  customerMessage: TicketMessage;
  actions: string[];
  reply: TicketMessage;
  /** Escalation note, manager and customer replies, final reply (in order). */
  followUp?: TicketMessage[];
};

export type SupportPolicyItem = {
  label: string;
  text: string;
};

export type PlaybookStep = {
  text: string;
  branches?: string[];
};

export type RefundSop = {
  title: string;
  intro: string;
  steps: PlaybookStep[];
};

export type DecisionRow = {
  situation: string;
  shipped: string;
  action: string;
  restock: string;
};

export type DecisionTable = {
  title: string;
  intro: string;
  columns: {
    situation: string;
    shipped: string;
    action: string;
    restock: string;
  };
  rows: DecisionRow[];
};

export type EscalationRules = {
  title: string;
  intro: string;
  questions: string[];
  rule: string;
  noteIntro: string;
  noteStructure: string[];
};

export type ReplyChecklist = {
  title: string;
  intro: string;
  items: string[];
};

/** UI labels for the homepage ticket showcase. */
export type SupportShowcaseLabels = {
  ticketsTitle: string;
  ticketsIntro?: string;
  tabListLabel: string;
  ticketPrefix: string;
  orderPrefix: string;
  actions: string;
  followUp: string;
  policyTitle: string;
};
