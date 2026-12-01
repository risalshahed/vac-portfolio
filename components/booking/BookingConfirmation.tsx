"use client";

import type { Ref } from "react";
import { CalendarPlus, CircleCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import {
  BOOKING_OWNER_NAME,
  bookingConfirmation,
  bookingEmail,
  fillTemplate,
} from "@/content/booking";
import {
  BOOKING_CONFIG,
  buildIcs,
  formatSlotDate,
  formatSlotTime,
  timeZoneLabel,
} from "@/lib/booking";
import type { BookingSummary } from "@/types/booking";

// Download .ics (adds to Google/Outlook/Apple calendar with a 15-min reminder)
const downloadIcs = (booking: BookingSummary) => {
  const ics = buildIcs({
    slot: booking.slot,
    organizer: BOOKING_OWNER_NAME,
    title: fillTemplate(bookingEmail.eventTitle, {
      service: booking.service,
      owner: BOOKING_OWNER_NAME,
    }),
    description: fillTemplate(bookingEmail.eventDescriptionVisitor, {
      minutes: BOOKING_CONFIG.slotMinutes,
      name: booking.name,
    }),
  });
  const url = URL.createObjectURL(
    new Blob([ics], { type: "text/calendar;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = bookingConfirmation.icsFilename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

type BookingConfirmationProps = {
  ref: Ref<HTMLDialogElement>;
  booking?: BookingSummary;
  onBookAnother: () => void;
};

// Native <dialog>: Esc closes, focus trap built in
const BookingConfirmation = ({
  ref,
  booking,
  onBookAnother,
}: BookingConfirmationProps) => {
  const slotMs = booking ? Date.parse(booking.slot) : 0;

  return (
    <dialog
      ref={ref}
      aria-labelledby="booking-confirmation-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-xl border border-navy/10 bg-white p-0 text-navy shadow-xl backdrop:bg-navy/40"
    >
      {booking && (
        <div className="flex flex-col items-center gap-6 px-6 py-10 text-center sm:px-10">
          <div className="flex size-16 items-center justify-center rounded-xl bg-primary-light">
            <CircleCheck
              className="size-8 text-primary-dark"
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-col gap-2">
            <h2
              id="booking-confirmation-title"
              className="text-2xl leading-tight font-bold tracking-tight break-words text-navy sm:text-3xl"
            >
              {fillTemplate(bookingConfirmation.title, { name: booking.name })}
            </h2>
            <p className="leading-relaxed text-navy/75">
              {booking.confirmationSent
                ? bookingConfirmation.emailSent
                : bookingConfirmation.emailNotSent}
            </p>
          </div>

          <div className="flex w-full flex-col gap-1.5 rounded-xl border border-navy/10 bg-surface px-5 py-6">
            <p className="text-lg leading-snug font-bold text-navy">
              {formatSlotDate(slotMs)}
            </p>
            <p className="text-navy/80">
              {formatSlotTime(slotMs)} (
              {timeZoneLabel(undefined, new Date(slotMs))}) ·{" "}
              {BOOKING_CONFIG.slotMinutes} {bookingConfirmation.minutes}
            </p>
            <p className="text-navy/80">{booking.service}</p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              onClick={() => downloadIcs(booking)}
              className="flex-1"
            >
              <CalendarPlus className="size-5" aria-hidden="true" />
              {bookingConfirmation.addToCalendar}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={onBookAnother}
              className="flex-1"
            >
              {bookingConfirmation.bookAnother}
            </Button>
          </div>

          <p className="text-sm leading-normal text-navy/70">
            {bookingConfirmation.calendarNote}
          </p>
        </div>
      )}
    </dialog>
  );
};

export default BookingConfirmation;
