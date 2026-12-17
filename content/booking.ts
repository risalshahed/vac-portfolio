import { site, vshRoutingNote, vshUrl } from "@/content/site";

// Copy for the "Book a call" calendar + inquiry form on /contact.

/** Name shown in emails, calendar events and the .ics file. */
export const BOOKING_OWNER_NAME = site.name;

export const bookingServiceOptions = [
  {
    value: "Shopify / Ecommerce support",
    label: "Shopify / Ecommerce support",
  },
  { value: "Car wash / Detailing desk", label: "Car wash / Detailing desk" },
  { value: "General / Admin VA", label: "General / Admin VA" },
  { value: "Dedicated VA", label: "Dedicated VA" },
  { value: "24/7 coverage", label: "24/7 coverage" },
  { value: "Other industry", label: "Other industry" },
];

/** Shown under the service dropdown: property leads go to VSH. */
export const bookingServiceNote = {
  text: vshRoutingNote,
  link: { label: "Visit Virtual Super Host", href: vshUrl },
};

// Form fields. `key` is the input name; the server action reads the same list.
export const bookingFields = [
  {
    key: "name",
    label: "Full name",
    required: true,
    maxLength: 100,
    placeholder: "e.g., John Doe",
  },
  {
    key: "email",
    label: "Work email",
    required: true,
    maxLength: 254,
    placeholder: "e.g., john@company.com",
  },
  {
    key: "phone",
    label: "Phone",
    required: true,
    maxLength: 40,
    placeholder: "e.g., +1 555 123 4567",
  },
  {
    key: "address",
    label: "Address",
    required: true,
    maxLength: 200,
    placeholder: "City, State, Country",
  },
  {
    key: "company",
    label: "Company name",
    required: true,
    maxLength: 120,
    placeholder: "Your company",
  },
  {
    key: "designation",
    label: "Designation",
    required: false,
    maxLength: 100,
    placeholder: "Your role",
  },
  {
    key: "website",
    label: "Company website",
    required: false,
    maxLength: 200,
    placeholder: "yourbrand.com",
  },
  {
    key: "service",
    label: "Service interest",
    required: true,
    maxLength: 100,
    placeholder: "Select a service",
  },
  {
    key: "details",
    label: "Project details",
    required: true,
    maxLength: 1000,
    placeholder:
      "Your channels, rough volumes, the tools you use and the work you'd like taken off your plate.",
  },
] as const;

export type BookingFieldKey = (typeof bookingFields)[number]["key"];

export const bookingSection = {
  id: "book",
  title: "Book a call",
  intro:
    "Pick a time that suits you and tell us a little about your business. We'll come to the call ready with questions about your channels, volumes and tools.",
  optionalLabel: "(optional)",
  submitLabel: "Book my call",
  pendingLabel: "Booking…",
};

export const bookingPicker = {
  dateStep: "Choose a date",
  timeStep: "Choose a time",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  timeZoneNote: "Times in your time zone",
  selectDatePrompt: "Select a date to see open times.",
  slotPassed: "This time has passed",
  slotBooked: "Already booked",
  /** Short label shown on a booked time. */
  bookedLabel: "Booked",
  slotRequired: "Please choose a date and time for your call.",
  weekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
};

export const bookingConfirmation = {
  /** {name} = visitor's name. */
  title: "You're booked, {name}",
  emailSent: "A confirmation email is on its way with everything you need.",
  emailNotSent:
    "Your call is booked. We'll follow up by email with everything you need.",
  minutes: "minutes",
  addToCalendar: "Add to calendar",
  bookAnother: "Book another call",
  calendarNote:
    "The calendar file adds the call and a 15-minute reminder to your own calendar.",
  icsFilename: "call.ics",
};

// Server action messages.
export const bookingMessages = {
  /** {fields} = comma-separated labels. */
  missingFields: "Please fill in: {fields}.",
  /** {field} = field label, {max} = character limit. */
  tooLong: "{field} must be {max} characters or fewer.",
  invalidEmail: "Please enter a valid email address.",
  invalidService: "Please select a service from the list.",
  slotRequired: bookingPicker.slotRequired,
  slotUnavailable:
    "That time is no longer available. Please choose another slot.",
  slotTaken: "That time was just booked. Please choose another slot.",
  generic: "Something went wrong. Please try again later.",
};

// Emails. {service}, {name}, {when}, {email}, {owner} are replaced in the action.
export const bookingEmail = {
  eventTitle: "{service} — Call with {owner}",
  eventDescriptionOwner: "Booked by {name} ({email})",
  eventDescriptionVisitor: "{minutes}-minute call booked by {name}.",
  ownerFrom: "Website booking form",
  ownerSubject: "New booking: {service} — {name} ({when})",
  ownerHeading: "New call booked from the website",
  appointmentLabel: "Appointment",
  clientTimeLabel: "Client's local time",
  visitorSubject: "You're booked: {service} — {when}",
  visitorGreeting: "Hi {name},",
  visitorBooked: "Your call with {owner} is booked.",
  whenLabel: "When",
  serviceLabel: "Service",
  visitorFooter:
    "The attached calendar file adds the call and a 15-minute reminder to your calendar. Reply to this email if you need to reschedule.",
};

/** Replaces {key} tokens in a template. */
export const fillTemplate = (
  template: string,
  values: Record<string, string | number>,
) => {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
};
