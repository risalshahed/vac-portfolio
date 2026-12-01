import type { Cta, NavLink, SectionIntro, SiteConfig } from "@/types/content";

export const site: SiteConfig = {
  name: "Virtual Assist Club",
  shortName: "VAC",
  url: "https://virtualassistclub.com",
  email: "connect@virtualassistclub.com",
  tagline: "Customer support and back-office operations, handled.",
  description:
    "Virtual assistants for US and UK small and medium businesses. Specialists in Shopify and car washes, ready for any industry. Weekday, weekend or 24/7 coverage.",
  locale: "en_US",
  address: "TODO: business postal address",
  // Components should fall back to /contact while this is still a TODO.
  bookingUrl: "TODO: booking link for the 20-minute discovery call",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Who we help", href: "/who-we-help" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  headerCta: {
    label: "Book a call",
    href: "/contact",
    variant: "primary",
    booking: true,
  },
  footerLinks: [
    { label: "Careers", href: "/careers" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  // TODO: add LinkedIn and any other social profile URLs.
  socialLinks: [],
};

export const vshUrl = "https://virtualsuperhost.com";

/** First item of every breadcrumb trail. */
export const homeCrumb: NavLink = { label: "Home", href: "/" };

export const vshNote = "Work delivered by our team at Virtual Super Host.";

/** Routes property leads to VSH. */
export const vshRoutingNote =
  "Property and short-term rental clients are served by our mother company, Virtual Super Host.";

export const footer = {
  blurb:
    "Virtual Assist Club is a managed support and back-office team based in Dhaka, Bangladesh, working for businesses in the US and UK.",
  navTitle: "Explore",
  moreTitle: "More",
  contactTitle: "Get in touch",
  copyright: "Virtual Assist Club. All rights reserved.",
};

// Screen-reader and small UI labels used by layout components.
export const uiText = {
  skipToContent: "Skip to main content",
  breadcrumbLabel: "Breadcrumb",
  primaryNavLabel: "Main",
  mobileNavLabel: "Mobile",
  footerNavLabel: "Footer",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  opensInNewTab: "(opens in a new tab)",
  emailLabel: "Email",
  addressLabel: "Address",
  socialLabel: "Social media",
};

export const notFoundPage: {
  title: string;
  description: string;
  heading: SectionIntro;
  links: Cta[];
} = {
  title: "Page not found",
  description: "The page you're looking for doesn't exist or has moved.",
  heading: {
    eyebrow: "404",
    title: "We couldn't find that page",
    intro:
      "The link may be out of date, or the page may have moved. These pages are a good place to pick things up again.",
  },
  links: [
    { label: "Go to the home page", href: "/", variant: "primary" },
    { label: "See our services", href: "/services", variant: "secondary" },
    { label: "Contact us", href: "/contact", variant: "ghost" },
  ],
};
