# Virtual Assist Club — Marketing Website

Read this whole file before doing anything. These rules apply to every task in this repo.

## 1. What this site is

Marketing website for **Virtual Assist Club (VAC)**, a Bangladesh-based managed outsourcing company.
We run **customer support and back-office operations** for businesses in the US and UK.

- Domain: https://virtualassistclub.com
- Business email: connect@virtualassistclub.com
- Founders: Reza (sales, clients, staffing, finance) and Risal (technology, systems, automation)
- Goal of the site: get qualified businesses to **book a 20-minute discovery call**.

We market the **whole business (people + process)**, not software. Software and automation are supporting capabilities, never the headline.

### Industries we serve (always in this order)

1. **Ecommerce / Shopify brands** — main target. Inbox ownership: order status, delivery issues, returns, replacements within policy, weekly reports. We work inside the client's own helpdesk (Gorgias, Zendesk, Gmail, etc.).
2. **Car washes and detailers (US)** — main target. Every call and message answered, membership cancellation saves, billing and failed-payment follow-up, damage-claim intake, review replies, weekly owner report. Human VAs only; live call answering needs a Dedicated plan.
3. **Short-term rentals / hospitality** — shown as **experience**, not a sales target. Our team runs 24/7 rostered guest communication (SMS and calls) and back-office support for hosts on Airbnb, Booking.com and other channels through our mother company Virtual Super Host (VSH). Property and short-term rental clients are served by VSH: the CTA in this section links to https://virtualsuperhost.com.

We position as **virtual assistants for any small or medium business**: Shopify and car wash are featured specialties, and other industries are shown as examples (data-driven grid in `content/industries.ts`), not limits. Keep industries data-driven (adding one should not require component changes).

### Tone and claims (VERY IMPORTANT)

- Write with **confidence**. Our team has real, hands-on experience running customer support and back-office operations: 24/7 rostered shifts, multi-channel inboxes, phone and SMS follow-up, escalations, QA and reporting. Present Shopify and car-wash support as services we deliver with that experience, not as experiments.
- Good phrasing: "We run your support inbox", "Experienced support and operations team", "Built for car washes", "From day one, you get…". Avoid timid wording like "we're just starting", "we'll try", or heavy "pilot" language (a paid pilot can still be offered as a sales step on Pricing and Contact).
- Hard limits (legal risk in the US/UK, and buyers check):
  - No invented client names, logos, testimonials, reviews, ratings or quotes.
  - No specific numbers (clients served, tickets handled, % saved, years) unless the founders supply them; use a `TODO:` string instead.
  - Don't say a named Shopify brand or car wash is our client until one is.
- VSH work can be described as our team's experience. On portfolio pages add the note: "Work delivered by our team at Virtual Super Host."
- Any fact that must be confirmed by the founders goes in content as a clear `TODO:` string, e.g. `"TODO: confirm number of properties supported"`. Never fill it with a guess.

## 2. Tech stack (already installed — do not change versions)

- Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4
- Package manager: **pnpm ONLY**

### pnpm rule (VERY IMPORTANT)

- Install: `pnpm add <pkg>` / dev: `pnpm add -D <pkg>`
- Run scripts: `pnpm dev`, `pnpm build`, `pnpm lint`
- One-off CLIs: `pnpm dlx <cli>` (never `npx`)
- **Never** use `npm`, `npx`, or `yarn`. Never create `package-lock.json` or `yarn.lock`.

### Packages to use

Runtime:
- `zod` — validate all form input on the server
- `resend` — send contact-form emails
- `lucide-react` — icons
- `clsx` + `tailwind-merge` — combine classes through a `cn()` helper in `lib/utils.ts`
- `schema-dts` — types for JSON-LD structured data

Dev:
- `prettier` + `prettier-plugin-tailwindcss`

Do **not** add: `next-seo`, `next-sitemap`, `axios`, MUI/Chakra/Bootstrap, styled-components, any CSS-in-JS, jQuery, or an animation library, unless the founders ask. Ask before adding any package not listed here.

No database in phase 1. (Phase 2 may add MySQL + Prisma for leads and job applications. Do not set it up now.)

## 3. Code style (follow exactly)

- **Arrow functions everywhere**, including pages and layouts. Match the existing style:
  ```tsx
  const Home = () => {
    return (...);
  };

  export default Home;
  ```
- Components: one component per file, PascalCase file names (`Hero.tsx`), `export default` at the bottom.
- Helpers and content files: camelCase/kebab-case names with named exports.
- Use the Next.js global types `PageProps<"/route">` and `LayoutProps<"/route">` for pages/layouts.
- In Next.js 16, `params` and `searchParams` are Promises: `const { slug } = await params;`
- TypeScript strict; no `any`. Define shared types in `types/`.
- Server Components by default. Add `"use client"` **only** to small leaf components that need state/effects/browser APIs (mobile menu toggle, contact form UI). Never put `"use client"` on a page or layout.
- All user-facing copy lives in `content/*.ts`, not hard-coded in components. Components receive data via props or import from `content/`.
- Use `next/image` for images, `next/link` for internal links.
- Use path alias `@/` for imports.
- Keep comments short and only where the code is not obvious.

## 4. Rendering and SEO

- Every page is statically generated (SSG). No `cookies()`, `headers()`, or uncached fetches in pages.
- Dynamic routes (`portfolio/[slug]`) use `generateStaticParams` and `dynamicParams = false`.
- Root layout sets `metadataBase: new URL("https://virtualassistclub.com")`, a title template `"%s | Virtual Assist Club"`, default description, OpenGraph and Twitter defaults.
- Every page exports `metadata` (or `generateMetadata`) with a unique title, description (140–160 chars), and `alternates.canonical`.
- Provide `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` (brand colors, site name, tagline), `app/icon` (favicon).
- JSON-LD via a `JsonLd` component that renders `<script type="application/ld+json">`:
  - Root: `Organization` + `WebSite`
  - Services page: `Service` items
  - Pages with FAQ: `FAQPage`
  - Inner pages: `BreadcrumbList`
- One `<h1>` per page, logical heading order, semantic landmarks (`header`, `nav`, `main`, `footer`, `section` with `aria-labelledby`).

## 5. Design system

- Font: **Inter** via `next/font/google` (replace Geist). Expose as `--font-inter` and use as the default sans font.
- Brand colors (Tailwind v4 — define in `app/globals.css` with `@theme`, not a JS config):
  - `--color-navy: #112742` (primary text, header, dark sections)
  - `--color-teal: #007C78` (accent, buttons, links)
  - white backgrounds, plus a light neutral surface (e.g. `#F5F7FA`)
- Style: clean, calm, trustworthy B2B. Generous whitespace, rounded-xl cards, subtle borders, no heavy gradients, no stock-photo-of-a-headset clichés.
- Mobile-first. Test at 375px, 768px, 1280px.
- Accessibility: WCAG AA contrast, visible focus states, keyboard-usable mobile menu, `alt` text on all images, form labels and error messages linked with `aria-describedby`.
- Targets: Lighthouse 95+ on Performance, Accessibility, Best Practices, SEO.

## 6. Folder structure

```
app/
  layout.tsx                 # root: <html>, Inter font, Header, Footer, Organization JSON-LD
  page.tsx                   # Home
  globals.css                # Tailwind import + @theme tokens
  not-found.tsx
  sitemap.ts
  robots.ts
  opengraph-image.tsx
  icon.tsx (or icon.png)
  services/page.tsx
  who-we-help/page.tsx       # "Who we help" (was /industries, 308 redirect in next.config.ts): #ecommerce, #car-wash, #other-industries, #short-term-rentals
  portfolio/page.tsx
  portfolio/[slug]/page.tsx
  pricing/page.tsx
  about/page.tsx
  contact/page.tsx
  careers/page.tsx
  privacy/page.tsx
  terms/page.tsx
components/
  layout/
    Header.tsx               # server; renders MobileNav for small screens
    MobileNav.tsx            # "use client"
    Footer.tsx
    Container.tsx
    Section.tsx
  sections/                  # page building blocks
    Hero.tsx
    IndustryCards.tsx
    ServiceGrid.tsx
    ProcessSteps.tsx
    ProofHighlight.tsx       # VSH experience block
    TrustAndSecurity.tsx
    PricingTable.tsx
    Faq.tsx                  # use native <details>/<summary>, no JS needed
    CtaBanner.tsx
    PageHeader.tsx           # h1 + intro for inner pages, with breadcrumb
  ui/
    Button.tsx               # renders <Link> or <button>; variants: primary, secondary, ghost
    Card.tsx
    Badge.tsx
    Input.tsx
    Textarea.tsx
    Select.tsx
  forms/
    ContactForm.tsx          # "use client"; uses useActionState with the server action
  seo/
    JsonLd.tsx
content/
  site.ts                    # name, url, email, tagline, nav links, footer links, social links, booking URL
  home.ts
  services.ts
  industries.ts
  portfolio.ts               # case studies as typed objects (slug, title, summary, problem, approach, outcome, tags)
  pricing.ts
  about.ts
  careers.ts
  faq.ts
lib/
  utils.ts                   # cn()
  seo.ts                     # helpers to build page metadata and JSON-LD objects
  validations/contact.ts     # zod schema
  actions/contact.ts         # "use server" action
  email/sendContactEmail.ts  # Resend call
types/
  content.ts
public/
  images/
.env.example
```

## 7. Pages and content

Navigation (header): Home · Services · Who we help · Portfolio · Pricing · About · Contact, plus a primary button **"Book a call"** (links to `/contact`).
Footer: short company line, nav links, Careers, Privacy, Terms, email, business address (`TODO: business postal address`), © year.

### Home (`/`)
1. Hero — H1 example: "Customer support and back-office operations, handled." Sub: virtual assistants for small and medium businesses, specialists in Shopify and car washes, ready for any industry; weekday, weekend or 24/7 coverage; from $2.80/hr. Buttons: "Book a 20-minute call" and "See how we work".
2. Industry cards linking to `/who-we-help#…`, in order: Ecommerce, Car wash, Any other business.
3. What we take off your plate — inbox and messaging, phone/SMS follow-up, order and booking workflows, reviews, data entry and reconciliation, weekly reporting.
4. How it works — Discovery call → Onboarding (5–10 business days: tools, playbooks, authority limits) → Go live on one queue → Weekly report and QA.
5. Experience highlight — our team's 24/7 rostered support operations (guest communication across Airbnb, Booking.com and other channels via VSH). Numbers only as `TODO:` placeholders.
6. Trust and security — named primary + trained backup, QA on sampled tickets, MFA and least-privilege access, we never take card numbers, written escalation and refund limits.
7. FAQ (5–6 questions).
8. CTA banner.

### Services (`/services`)
- Customer support desk (email, chat, SMS, social DMs) — shared or dedicated.
- Phone and messaging coverage (live calls on Dedicated plans; missed calls returned on shared plans; AI tools paid by the client).
- General / Admin VA — email and calendar, research and data entry, lead lists and CRM, social scheduling, bookkeeping support, document prep.
- Back-office operations — order/booking workflows, CRM upkeep, data validation, reconciliation, review replies.
- Tech-enabled operations — helpdesk setup, automations, integrations, and booking/channel sync. Keep this as a supporting service; mention that developer-led work is quoted separately.
- For each service: what's included, what we escalate to you, typical outcomes (no invented numbers).

### Who we help (`/who-we-help`)
One page, sections in this order with anchor ids (plus `#other-industries` grid after car wash). Each section: the problem in their words → what we handle → what stays with you (escalations) → CTA.
- `#ecommerce` — Shopify/DTC: order status, delivery exceptions, returns intake, replacements within policy, weekly recurring-issue report. Works in the client's helpdesk. CTA: book a call.
- `#car-wash` — messages answered and missed calls returned, membership saves (pause/downgrade offers), failed-payment follow-up, damage-claim intake, Google review replies, weekly owner report. CTA: free missed-call audit / book a call.
- `#short-term-rentals` — labelled "Our experience": guest messaging and calls 24/7, check-in/out questions, issue escalation to hosts/cleaners, reviews, multi-channel booking coordination, delivered through VSH. CTA: "Visit Virtual Super Host" (external link, `rel="noopener"`).

### Portfolio (`/portfolio`, `/portfolio/[slug]`)
Start with these entries (all copy marked TODO where facts are needed):
1. `str-guest-communication` — 24/7 guest communication for short-term rental hosts (VSH). Main case study.
2. `str-back-office` — back-office support for STR operations (VSH).
3. `booking-sync` — multi-platform booking sync: AirHost PMS as single source of truth, availability synced across channels via iCalendar blocks. Frame as an internal tool that makes operations reliable, not as a product for sale.
Each detail page: context → challenge → what the team did → result (`TODO`) → stack/tools (for booking-sync only).
Show a small note: "Work delivered by our team at Virtual Super Host."

### Pricing (`/pricing`)
Hourly, labor-only pricing (see `content/pricing.ts` for the full wording):
- Shared VA from $2.80/hr, Dedicated VA from $3.70/hr, 24/7 Coverage $3.70/hr, Dedicated 24/7 custom quote.
- Weekend Shared $3.40/hr, Weekend Dedicated $4.50/hr (billed per weekend); public holidays at the weekend rate.
- Car Wash VA Desk: human VAs only, priced at the standard rates.
- Notes: prepaid monthly in USD, 30-day paid pilot, labor only (software, tools and AI paid by the client), developer and automation work quoted separately.
Keep all numbers in `content/pricing.ts` so the founders can edit them. Add a pricing FAQ.

### About (`/about`)
Mission, founders (Reza, Risal — photos and bios as TODO; Risal is also Tech Co-Founder & CTO of Virtual Super Host), how we work, our Dhaka team, quality and security standards, link to Careers.

### Contact (`/contact`)
Two columns: contact form + "What happens next" steps and a booking link (`content/site.ts` → `bookingUrl`, TODO).
Form fields: name, work email, company, website (optional), industry (select: Ecommerce / Shopify, Car wash / Detailing, Other), team size (select), message, hidden honeypot field `company_website`.

### Careers (`/careers`)
Short employer pitch, roles we hire (customer support agent, QA/team lead), requirements (strong written English, reliable internet, evening/night shifts in Dhaka time), how to apply: email link to connect@virtualassistclub.com with subject line format. No upload form in phase 1.

### Privacy, Terms
Plain-language placeholders with a visible "TODO: legal review" note. Include business address TODO and contact email.

### 404
Friendly message + links to Home, Services, Contact.

## 8. Contact form flow

- `lib/validations/contact.ts`: zod schema with trimmed strings, email validation, length limits, enum for industry.
- `lib/actions/contact.ts`: `"use server"` action used with `useActionState`. Steps: read FormData → reject if honeypot filled (return success silently) → `safeParse` → on error return field errors → send email via `lib/email/sendContactEmail.ts` → return `{ status: "success" }`.
- Never expose secrets to the client. Read `process.env` only in server files.
- `.env.example`:
  ```
  RESEND_API_KEY=
  CONTACT_TO_EMAIL=connect@virtualassistclub.com
  CONTACT_FROM_EMAIL=
  ```
- UI: inline field errors, disabled submit while pending, success message replacing the form.

## 9. TODO placeholders never render

Content may hold founder placeholders (`"TODO: …"`). They must never reach the live site or JSON-LD. Use the helpers in `lib/content.ts`:

- `isFilled(value)` — false for missing, empty, or strings starting with `TODO`. Check before rendering any optional value (stat, link, bio line, social icon, address).
- `filled(items)` — keeps only array items with no empty/TODO string anywhere inside. Use it for every content list.
- Never put an inline `TODO` inside a sentence. Multi-sentence copy (e.g. founder bios) is a `string[]` where each item is fully written or a whole `"TODO: …"`; render it through `filled()`.
- Hide the item, never show placeholder text. If every item in a block is filtered out, hide the whole block (heading included).
- Booking buttons set `booking: true` on their `Cta` and go through `resolveCta()` (uses `getBookingHref()`: `site.bookingUrl` when filled, otherwise `/contact`).
- JSON-LD builders in `lib/seo.ts` only add optional fields (`address`, `sameAs`, …) when filled. `JsonLd` also strips any TODO strings as a safety net.
- The root layout renders the only `<main id="main">`; pages must not add another `<main>`.

## 10. Definition of done (every task)

1. `pnpm lint` passes with no errors.
2. `pnpm build` passes and every page is listed as static (○ or ●) in the build output.
3. No `"use client"` on pages/layouts; no hard-coded copy in components.
4. Mobile layout checked.
5. Summarise what changed and list any new `TODO:` items for the founders.