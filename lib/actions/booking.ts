"use server";

import nodemailer from "nodemailer";
import {
  BOOKING_OWNER_NAME,
  bookingConfirmation,
  bookingEmail,
  bookingFields,
  bookingMessages,
  fillTemplate,
  type BookingFieldKey,
} from "@/content/booking";
import {
  BOOKING_CONFIG,
  buildIcs,
  formatSlotFull,
  getBookedSlots,
  isValidSlot,
} from "@/lib/booking";
import type { InquiryState } from "@/types/booking";

// Gmail SMTP (free, ~500 mails/day). Credentials in .env.local
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
});

// Escape user input before putting it into HTML
const escapeHtml = (value: string) => {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

/** Collapses whitespace so user input can't add lines to a subject. */
const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

// An invalid time zone makes Intl throw, so validate it
const validTimeZone = (timeZone: string) => {
  if (!timeZone) return undefined;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return timeZone;
  } catch {
    return undefined;
  }
};

export const sendInquiry = async (
  _prevState: InquiryState,
  formData: FormData,
): Promise<InquiryState> => {
  const data = Object.fromEntries(
    bookingFields.map((f) => [f.key, String(formData.get(f.key) ?? "").trim()]),
  ) as Record<BookingFieldKey, string>;

  const missing = bookingFields.filter((f) => f.required && !data[f.key]);
  if (missing.length) {
    return {
      status: "error",
      message: fillTemplate(bookingMessages.missingFields, {
        fields: missing.map((f) => f.label).join(", "),
      }),
    };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { status: "error", message: bookingMessages.invalidEmail };
  }

  // Slot (UTC ISO): must be a valid grid slot, in the future, and not booked
  const slot = String(formData.get("slot") ?? "").trim();
  const clientTimeZone = String(formData.get("timezone") ?? "").trim();
  if (!slot) {
    return { status: "error", message: bookingMessages.slotRequired };
  }
  if (!isValidSlot(slot) || Date.parse(slot) <= Date.now()) {
    return { status: "error", message: bookingMessages.slotUnavailable };
  }
  // TODO (DB): save the booking here with the slot as a UTC timestamp (never local time) and a
  // unique constraint on it to prevent double booking. The UI converts it to each viewer's time zone.
  if ((await getBookedSlots()).includes(new Date(slot).toISOString())) {
    return { status: "error", message: bookingMessages.slotTaken };
  }
  const slotMs = Date.parse(slot);
  const viewerTimeZone = validTimeZone(clientTimeZone);
  const businessTime = formatSlotFull(slotMs, BOOKING_CONFIG.timeZone);
  const clientTime = viewerTimeZone
    ? formatSlotFull(slotMs, viewerTimeZone)
    : "-";

  const gmailUser = process.env.GMAIL_USER;
  if (!gmailUser || !process.env.GMAIL_APP_PASSWORD) {
    const missingEnv = ["GMAIL_USER", "GMAIL_APP_PASSWORD"].filter(
      (k) => !process.env[k],
    );
    console.error(
      `[booking] Missing env ${missingEnv.join(", ")}. Set them in .env.local and restart the dev server`,
    );
    return { status: "error", message: bookingMessages.generic };
  }

  const recipients = (process.env.CONTACT_TO_EMAIL ?? "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  if (!recipients.length) recipients.push(gmailUser);

  const entries = [
    {
      label: bookingEmail.appointmentLabel,
      value: `${businessTime} · ${BOOKING_CONFIG.slotMinutes} ${bookingConfirmation.minutes}`,
    },
    { label: bookingEmail.clientTimeLabel, value: clientTime },
    ...bookingFields.map((f) => ({
      label: f.label,
      value: data[f.key] || "-",
    })),
  ];
  const text = entries.map((e) => `${e.label}: ${e.value}`).join("\n");
  const rows = entries
    .map(
      (e) =>
        `<tr><td style="padding:6px 12px;font-weight:bold;vertical-align:top;white-space:nowrap">${escapeHtml(e.label)}</td>` +
        `<td style="padding:6px 12px;white-space:pre-wrap">${escapeHtml(e.value)}</td></tr>`,
    )
    .join("");
  const ics = buildIcs({
    slot,
    organizer: BOOKING_OWNER_NAME,
    title: fillTemplate(bookingEmail.eventTitle, {
      service: oneLine(data.service),
      owner: BOOKING_OWNER_NAME,
    }),
    description: fillTemplate(bookingEmail.eventDescriptionOwner, {
      name: data.name,
      email: data.email,
    }),
  });
  const icalEvent = {
    filename: bookingConfirmation.icsFilename,
    method: "PUBLISH",
    content: ics,
  };

  try {
    await transporter.sendMail({
      from: `"${bookingEmail.ownerFrom}" <${gmailUser}>`,
      to: recipients,
      replyTo: `"${data.name.replace(/"/g, "")}" <${data.email}>`,
      subject: oneLine(
        fillTemplate(bookingEmail.ownerSubject, {
          service: data.service,
          name: data.name,
          when: businessTime,
        }),
      ),
      text,
      html: `<h2>${escapeHtml(bookingEmail.ownerHeading)}</h2><table style="border-collapse:collapse">${rows}</table>`,
      icalEvent,
    });
  } catch (err) {
    console.error("[booking] Failed to send owner email", err);
    return { status: "error", message: bookingMessages.sendFailed };
  }

  // Confirmation email to the visitor. If it fails, the booking still reached the owner → still success
  let confirmationSent = true;
  try {
    const when = viewerTimeZone ? clientTime : businessTime;
    const whenLine = `${when} · ${BOOKING_CONFIG.slotMinutes} ${bookingConfirmation.minutes}`;
    const greeting = fillTemplate(bookingEmail.visitorGreeting, {
      name: data.name,
    });
    const booked = fillTemplate(bookingEmail.visitorBooked, {
      owner: BOOKING_OWNER_NAME,
    });
    await transporter.sendMail({
      from: `"${BOOKING_OWNER_NAME}" <${gmailUser}>`,
      to: data.email,
      replyTo: recipients[0],
      subject: oneLine(
        fillTemplate(bookingEmail.visitorSubject, {
          service: data.service,
          when,
        }),
      ),
      text:
        `${greeting}\n\n${booked}\n\n` +
        `${bookingEmail.whenLabel}: ${whenLine}\n${bookingEmail.serviceLabel}: ${data.service}\n\n` +
        bookingEmail.visitorFooter,
      html:
        `<p>${escapeHtml(greeting)}</p><p>${escapeHtml(booked)}</p>` +
        `<p><strong>${bookingEmail.whenLabel}:</strong> ${escapeHtml(whenLine)}<br/>` +
        `<strong>${bookingEmail.serviceLabel}:</strong> ${escapeHtml(data.service)}</p>` +
        `<p>${escapeHtml(bookingEmail.visitorFooter)}</p>`,
      icalEvent,
    });
  } catch (err) {
    confirmationSent = false;
    console.error("[booking] Failed to send visitor confirmation email", err);
  }

  return {
    status: "success",
    message: "",
    booking: {
      name: data.name,
      slot: new Date(slot).toISOString(),
      service: data.service,
      confirmationSent,
    },
  };
};
