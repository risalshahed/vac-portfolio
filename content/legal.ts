import type { LegalPage } from "@/types/content";
import { homeCrumb, site } from "@/content/site";

// Plain-language placeholders until the founders get a legal review.
const reviewNotice = {
  title: "This page is pending legal review",
  description:
    "This is a plain-language summary while our policies are reviewed. If you have a question, email us and we'll answer it directly.",
};

export const privacyPage: LegalPage = {
  meta: {
    title: "Privacy policy",
    description:
      "How Virtual Assist Club collects, uses and protects the information you share through our website and contact form, and how to ask us about your data.",
    path: "/privacy",
  },
  breadcrumbs: [homeCrumb, { label: "Privacy", href: "/privacy" }],
  heading: {
    eyebrow: "Legal",
    title: "Privacy policy",
    intro:
      "We collect as little information as we need, use it only to reply to you and run our services, and never sell it.",
  },
  notice: reviewNotice,
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      paragraphs: [
        `${site.name} is a managed customer support and back-office company based in Dhaka, Bangladesh, working for businesses in the US and UK.`,
        "TODO: registered company name and registration details",
      ],
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      paragraphs: [
        "When you use our contact form, we collect your name, work email, company, website (if you give it), industry, team size and your message.",
        "When you email us, we receive your email address and anything you include in your message.",
        "If you apply for a job, we receive the CV and details you send us by email.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      paragraphs: [
        "We use your details to reply to you, arrange a discovery call, prepare a proposal and, if you become a client, deliver our services.",
        "We use job applications only to assess your application and contact you about it.",
        "We do not sell your information or use it for third-party advertising.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      paragraphs: [
        "We use a small number of trusted service providers to run this website and deliver email, such as our hosting provider and our email delivery service. They only process your information to provide those services to us.",
        "We may share information if the law requires it.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      paragraphs: [
        "This website does not use advertising or analytics cookies. If that changes, we will update this page first.",
      ],
    },
    {
      id: "client-data",
      title: "Data we handle for clients",
      paragraphs: [
        "When we run support for a client, we work inside the client's own tools and handle their customers' data on their behalf and under their instructions.",
        "Our team uses multi-factor authentication and least-privilege access, and we never ask for, store or enter customer payment card details.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      paragraphs: [
        "We keep enquiries and applications only as long as we need them for the purposes above.",
        "TODO: confirm retention periods for enquiries and job applications",
      ],
    },
    {
      id: "your-rights",
      title: "Your choices and rights",
      paragraphs: [
        "You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Email us and we'll respond as quickly as we can.",
        "Depending on where you live, you may also have the right to complain to your local data protection authority.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      paragraphs: [
        "We may update this page from time to time. The current version is always the one published here.",
      ],
    },
  ],
  contact: {
    title: "Questions about your data",
    intro: "Email us and a founder will reply.",
  },
};

export const termsPage: LegalPage = {
  meta: {
    title: "Terms of use",
    description:
      "The terms for using the Virtual Assist Club website, including how our pricing and service descriptions work and how client agreements are made in writing.",
    path: "/terms",
  },
  breadcrumbs: [homeCrumb, { label: "Terms", href: "/terms" }],
  heading: {
    eyebrow: "Legal",
    title: "Terms of use",
    intro:
      "The simple rules for using this website. Our services themselves are always covered by a separate written agreement.",
  },
  notice: reviewNotice,
  sections: [
    {
      id: "using-this-site",
      title: "Using this website",
      paragraphs: [
        `By using ${site.url.replace(/^https?:\/\//, "")}, you agree to these terms. If you don't agree, please don't use the site.`,
        "Please don't misuse the site, for example by trying to break its security, sending spam through the contact form or copying it in bulk.",
      ],
    },
    {
      id: "our-services",
      title: "Our services",
      paragraphs: [
        "The services described on this website are provided under a written agreement with each client. That agreement sets out the scope, coverage hours, escalation limits, price and other terms.",
        "Nothing on this website is an offer or a contract on its own.",
      ],
    },
    {
      id: "pricing",
      title: "Pricing",
      paragraphs: [
        "Prices on this website are starting prices in US dollars. Your final price depends on channels, volume and coverage hours, and we confirm it in writing before work starts.",
      ],
    },
    {
      id: "content",
      title: "Our content",
      paragraphs: [
        `The text, design and branding on this website belong to ${site.name}. You may share links to our pages, but please don't copy our content without permission.`,
      ],
    },
    {
      id: "other-sites",
      title: "Links to other websites",
      paragraphs: [
        "Some pages link to other websites, such as our mother company Virtual Super Host. We are not responsible for the content or policies of those sites.",
      ],
    },
    {
      id: "liability",
      title: "Accuracy and liability",
      paragraphs: [
        "We work to keep this website accurate and up to date, but it is provided for general information. To the extent the law allows, we are not liable for losses arising from your use of the website itself.",
      ],
    },
    {
      id: "governing-law",
      title: "Governing law",
      paragraphs: ["TODO: confirm governing law and jurisdiction"],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      paragraphs: [
        "We may update these terms from time to time. The current version is always the one published here.",
      ],
    },
  ],
  contact: {
    title: "Questions about these terms",
    intro: "Email us and a founder will reply.",
  },
};
