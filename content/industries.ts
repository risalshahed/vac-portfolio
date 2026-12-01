import type {
  Cta,
  CtaBannerContent,
  Industry,
  IndustryCardItem,
  IndustryExample,
  InnerPage,
  SectionIntro,
} from "@/types/content";
import { contactTopicHref } from "@/content/contact";
import { homeCrumb, vshNote, vshRoutingNote, vshUrl } from "@/content/site";

export const WHO_WE_HELP_PATH = "/who-we-help";

/** Anchor of the "other industries" grid on /who-we-help. */
export const OTHER_INDUSTRIES_ID = "other-industries";

export const industriesPage: InnerPage = {
  meta: {
    title: "Who we help",
    description:
      "Virtual assistants for small and medium businesses: Shopify and car wash specialists, plus home services, clinics, agencies, logistics and many more industries.",
    path: WHO_WE_HELP_PATH,
  },
  heading: {
    eyebrow: "Who we help",
    title: "Virtual assistants for small and medium businesses",
    intro:
      "If your business runs on email, phones, bookings and spreadsheets, we can run that work for you. We specialise in Shopify brands and car washes, and the industries below are examples, not limits.",
  },
  breadcrumbs: [homeCrumb, { label: "Who we help", href: WHO_WE_HELP_PATH }],
};

export const industryLabels = {
  navLabel: "Sections on this page",
  otherIndustriesNav: "Other industries",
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

// Home page intro above the industry cards.
export const industriesIntro: SectionIntro = {
  eyebrow: "Who we help",
  title: "Virtual assistants for small and medium businesses",
  intro: "Specialists in Shopify and car washes, ready for any industry.",
};

// Order matters: rendered top to bottom on /who-we-help. Experience entries come after the other-industries grid.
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
      "Messages answered, missed calls returned, membership cancellations saved where possible, failed payments followed up, and a weekly owner report.",
    problem:
      "The phone rings while the team is busy on the line, members cancel because nobody offered a pause, failed payments sit unchased, and Google reviews go unanswered. Each one is revenue walking out the door.",
    weHandle: [
      "Texts and web messages answered and missed calls returned during your covered hours, with live call answering on a Dedicated plan",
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
    summary: `Our team runs 24/7 rostered guest communication and back-office support for hosts on Airbnb, Booking.com and other channels. ${vshRoutingNote}`,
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

/** Home page cards: featured specialties, then "Any other business". */
export const homeIndustryCards: IndustryCardItem[] = [
  ...industries
    .filter((industry) => !industry.isExperience)
    .map((industry) => ({
      id: industry.id,
      name: industry.name,
      summary: industry.summary,
      href: `${WHO_WE_HELP_PATH}#${industry.id}`,
      icon: industry.icon,
    })),
  {
    id: "any-business",
    name: "Any other business",
    summary:
      "Clinics, home services, agencies, logistics, professional services and more. If the work is done on a computer or phone, we can help.",
    href: `${WHO_WE_HELP_PATH}#${OTHER_INDUSTRIES_ID}`,
    icon: "LayoutGrid",
  },
];

export const otherIndustriesIntro: SectionIntro = {
  eyebrow: "Other industries",
  title: "Examples of who we help",
  intro:
    "These are examples, not limits. Each one runs on the same kind of work: messages, calls, bookings, records and follow-up.",
};

// Property and short-term rentals are served by Virtual Super Host, so they are not listed here.
export const otherIndustries: IndustryExample[] = [
  {
    name: "Ecommerce beyond Shopify",
    examples: "Amazon, Etsy, eBay, TikTok Shop, WooCommerce",
    work: "Order issues, listings, returns, marketplace messages",
    icon: "Store",
  },
  {
    name: "Home services",
    examples:
      "HVAC, plumbing, electrical, cleaning, landscaping, pest control, roofing",
    work: "Call answering, job booking, quote follow-up, dispatch support, reviews",
    icon: "House",
  },
  {
    name: "Auto",
    examples: "Repair shops, detailers, small dealerships, tire shops",
    work: "Appointment booking, reminders, review replies, lead follow-up",
    icon: "CarFront",
  },
  {
    name: "Fitness, beauty and wellness",
    examples: "Gyms, yoga studios, salons, spas",
    work: "Membership billing, cancellation saves, bookings",
    note: "This is close to the car wash playbook.",
    icon: "Dumbbell",
  },
  {
    name: "Clinics",
    examples: "Dental, chiropractic, physio, vet, med spa",
    work: "Appointment scheduling, reminders, intake forms, insurance verification support",
    icon: "Stethoscope",
  },
  {
    name: "Restaurants and cafés",
    work: "Reservations, catering inquiries, delivery-platform issues, reviews",
    icon: "UtensilsCrossed",
  },
  {
    name: "Professional services",
    examples: "Law, accounting, insurance agencies",
    work: "Client intake, document collection, scheduling, renewal reminders",
    icon: "Briefcase",
  },
  {
    name: "Marketing and creative agencies",
    work: "Client reporting, social scheduling, project admin",
    icon: "Megaphone",
  },
  {
    name: "SaaS and tech startups",
    work: "First-line support, user onboarding, CRM updates",
    icon: "Laptop",
  },
  {
    name: "Logistics and trucking",
    work: "Shipment tracking updates, dispatch support, paperwork, invoicing",
    icon: "Truck",
  },
  {
    name: "Coaches, courses and online education",
    work: "Student support, scheduling, community moderation",
    icon: "GraduationCap",
  },
  {
    name: "Recruitment and staffing agencies",
    work: "Candidate sourcing, interview scheduling, database upkeep",
    icon: "UserSearch",
  },
  {
    name: "Construction and contractors",
    work: "Estimate follow-up, supplier coordination, permit paperwork",
    icon: "HardHat",
  },
  {
    name: "Events and travel agencies",
    work: "Bookings, itineraries, vendor coordination",
    icon: "Plane",
  },
  {
    name: "Nonprofits",
    work: "Donor database, volunteer scheduling, email campaigns",
    icon: "HeartHandshake",
  },
];

export const otherIndustriesClosing: {
  title: string;
  description: string;
  cta: Cta;
} = {
  title: "Don't see your industry?",
  description: "If the work is done on a computer or phone, we can help.",
  cta: {
    label: "Book a call",
    href: "/contact",
    variant: "primary",
    booking: true,
  },
};
