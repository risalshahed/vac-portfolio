"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight, Globe } from "lucide-react";
import {
  refreshBookedSlots,
  useBookedSlots,
} from "@/components/booking/useBookedSlots";
import { bookingPicker } from "@/content/booking";
import {
  compareLocalDate,
  formatSlotTime,
  isSlotBookable,
  localDateKey,
  sameLocalDate,
  slotsForLocalDate,
  timeZoneLabel,
  toLocalDate,
  type LocalDate,
} from "@/lib/booking";
import { cn } from "@/lib/utils";

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

// "Now" store: 0 on the server/prerender (time unknown; prerender forbids Date.now()),
// real time in the browser, refreshed every 30 s so past slots disable themselves.
let nowValue = 0;
const subscribeNow = (onChange: () => void) => {
  const id = setInterval(() => {
    nowValue = Date.now();
    onChange();
  }, 30_000);
  return () => clearInterval(id);
};
const getNowSnapshot = () => nowValue || (nowValue = Date.now());
const getServerNowSnapshot = () => 0;
const useNow = () => {
  return useSyncExternalStore(
    subscribeNow,
    getNowSnapshot,
    getServerNowSnapshot,
  );
};

const StepTitle = ({
  step,
  children,
}: {
  step: number;
  children: ReactNode;
}) => {
  return (
    <div className="flex items-center gap-4">
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm leading-none font-bold text-white"
      >
        {step}
      </span>
      <h3 className="text-lg leading-none font-bold text-navy">{children}</h3>
    </div>
  );
};

// Date + time slot picker. The selected slot (UTC ISO) and viewer time zone go to the form via inputs.
const AppointmentPicker = () => {
  const now = useNow();
  const isClient = now !== 0;
  const booked = useBookedSlots();
  const today = toLocalDate(new Date(now));

  const [view, setView] = useState<{ year: number; month: number } | null>(
    null,
  );
  const [selectedDate, setSelectedDate] = useState<LocalDate | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const slotInputRef = useRef<HTMLInputElement>(null);

  const viewMonth = view ?? { year: today.year, month: today.month };
  const isCurrentMonth =
    viewMonth.year === today.year && viewMonth.month === today.month;
  const timeZone = isClient
    ? Intl.DateTimeFormat().resolvedOptions().timeZone
    : "";

  // Clear the picker when the form resets (after a successful submit)
  useEffect(() => {
    const form = slotInputRef.current?.form;
    if (!form) return;
    const onReset = () => {
      setSelectedDate(null);
      setSelectedSlot(null);
      setView(null);
    };
    form.addEventListener("reset", onReset);
    return () => form.removeEventListener("reset", onReset);
  }, [isClient]);

  // Drop the selection if it has passed or become booked
  const selectionStillValid =
    selectedSlot !== null && isSlotBookable(selectedSlot, now, booked);
  const activeSlot = selectionStillValid ? selectedSlot : null;

  // Native "required" message when no slot is chosen
  useEffect(() => {
    slotInputRef.current?.setCustomValidity(
      activeSlot === null ? bookingPicker.slotRequired : "",
    );
  }, [activeSlot, isClient]);

  // Calendar grid incl. leading/trailing days, as many week rows as needed
  const firstOfMonth = new Date(viewMonth.year, viewMonth.month, 1);
  const daysInMonth = new Date(
    viewMonth.year,
    viewMonth.month + 1,
    0,
  ).getDate();
  const cellCount = Math.ceil((firstOfMonth.getDay() + daysInMonth) / 7) * 7;
  const cells = Array.from({ length: cellCount }, (_, i) => {
    const d = toLocalDate(
      new Date(viewMonth.year, viewMonth.month, 1 - firstOfMonth.getDay() + i),
    );
    return { date: d, inMonth: d.month === viewMonth.month };
  });

  const daySlots = selectedDate ? slotsForLocalDate(selectedDate) : [];

  const dayHasOpenSlot = (date: LocalDate) => {
    if (compareLocalDate(date, today) < 0) return false;
    return slotsForLocalDate(date).some((s) => isSlotBookable(s, now, booked));
  };

  const changeMonth = (delta: number) => {
    const d = new Date(viewMonth.year, viewMonth.month + delta, 1);
    // Can't go before the current month
    if (d.getFullYear() * 12 + d.getMonth() < today.year * 12 + today.month)
      return;
    setView({ year: d.getFullYear(), month: d.getMonth() });
  };

  const selectDate = (date: LocalDate) => {
    setSelectedDate(date);
    setSelectedSlot(null);
    void refreshBookedSlots();
    if (date.month !== viewMonth.month || date.year !== viewMonth.year)
      setView({ year: date.year, month: date.month });
  };

  return (
    <div className="relative flex flex-col gap-7">
      {/* Sent with the form: slot (UTC ISO) + viewer time zone. The required input is invisible, for validation */}
      <input
        ref={slotInputRef}
        name="slot"
        required
        tabIndex={-1}
        aria-hidden="true"
        value={activeSlot !== null ? new Date(activeSlot).toISOString() : ""}
        onChange={() => {}}
        onInvalid={() =>
          slotInputRef.current
            ?.closest("[data-appointment]")
            ?.scrollIntoView({ behavior: "smooth", block: "center" })
        }
        className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
      />
      <input type="hidden" name="timezone" value={timeZone} />

      <div data-appointment className="flex flex-col gap-7">
        {/* ---------- 1) Date ---------- */}
        <div className="flex flex-col gap-6">
          <StepTitle step={1}>{bookingPicker.dateStep}</StepTitle>

          {isClient ? (
            <div className="mx-auto flex w-full max-w-[22rem] flex-col gap-4">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  disabled={isCurrentMonth}
                  aria-label={bookingPicker.previousMonth}
                  className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-navy transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:text-navy/25 disabled:hover:bg-transparent"
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
                <p
                  aria-live="polite"
                  className="text-lg leading-none font-semibold text-navy"
                >
                  {monthFormatter.format(
                    new Date(viewMonth.year, viewMonth.month, 1),
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  aria-label={bookingPicker.nextMonth}
                  className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-navy transition-colors hover:bg-surface"
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
              </div>

              <div
                role="grid"
                aria-label={bookingPicker.dateStep}
                className="grid grid-cols-7 gap-y-2 text-center"
              >
                {bookingPicker.weekdays.map((w) => (
                  <span
                    key={w}
                    role="columnheader"
                    className="pb-2 text-sm leading-none text-navy/70"
                  >
                    {w}
                  </span>
                ))}
                {cells.map(({ date, inMonth }) => {
                  const enabled = dayHasOpenSlot(date);
                  const isToday = sameLocalDate(date, today);
                  const isSelected =
                    selectedDate !== null && sameLocalDate(date, selectedDate);
                  return (
                    <div
                      key={localDateKey(date)}
                      role="gridcell"
                      className="flex justify-center"
                    >
                      <button
                        type="button"
                        disabled={!enabled}
                        onClick={() => selectDate(date)}
                        aria-pressed={isSelected}
                        aria-current={isToday ? "date" : undefined}
                        aria-label={new Date(
                          date.year,
                          date.month,
                          date.day,
                        ).toDateString()}
                        className={cn(
                          "flex size-10 items-center justify-center rounded-xl text-base leading-none transition-colors",
                          isSelected
                            ? "bg-navy text-white ring-4 ring-navy/15"
                            : isToday && enabled
                              ? "bg-navy/10 text-navy hover:bg-navy/20"
                              : isToday
                                ? "bg-surface text-navy/50"
                                : !enabled
                                  ? "text-navy/30"
                                  : inMonth
                                    ? "text-navy hover:bg-surface"
                                    : "text-navy/70 hover:bg-surface",
                          enabled ? "cursor-pointer" : "cursor-not-allowed",
                        )}
                      >
                        {date.day}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            // SSR placeholder with the calendar's height so the layout doesn't jump
            <div
              aria-hidden="true"
              className="mx-auto h-[22rem] w-full max-w-[22rem] animate-pulse rounded-xl bg-surface"
            />
          )}
        </div>

        <div className="border-t border-navy/10" />

        {/* ---------- 2) Time ---------- */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <StepTitle step={2}>{bookingPicker.timeStep}</StepTitle>
            {isClient && (
              <p className="flex items-center gap-1.5 text-sm leading-none text-navy/70">
                <Globe className="size-4 shrink-0" aria-hidden="true" />
                {bookingPicker.timeZoneNote} (
                {timeZoneLabel(timeZone, new Date(daySlots[0] ?? now))})
              </p>
            )}
          </div>

          {selectedDate && daySlots.length > 0 ? (
            <div
              role="radiogroup"
              aria-label={bookingPicker.timeStep}
              className="grid grid-cols-3 gap-3 sm:grid-cols-4"
            >
              {daySlots.map((slot) => {
                const bookable = isSlotBookable(slot, now, booked);
                const isSelected = activeSlot === slot;
                const isPast = slot <= now;
                const isBooked = !bookable && !isPast;
                return (
                  <button
                    key={slot}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={!bookable}
                    onClick={() => setSelectedSlot(slot)}
                    title={
                      !bookable
                        ? isPast
                          ? bookingPicker.slotPassed
                          : bookingPicker.slotBooked
                        : undefined
                    }
                    className={cn(
                      "flex flex-col items-center justify-center gap-1 rounded-xl border px-2 text-sm leading-none font-medium whitespace-nowrap transition-colors sm:text-base",
                      // Both fit the same row height
                      isBooked ? "py-1.5" : "py-3.5",
                      isSelected
                        ? "cursor-pointer border-navy bg-navy text-white"
                        : bookable
                          ? "cursor-pointer border-navy/15 bg-white text-navy hover:border-navy"
                          : isBooked
                            ? "cursor-not-allowed border-dashed border-navy/25 bg-surface text-navy/50"
                            : "cursor-not-allowed border-navy/10 bg-surface text-navy/40 line-through",
                    )}
                  >
                    <span className={cn(isBooked && "line-through")}>
                      {formatSlotTime(slot)}
                    </span>
                    {isBooked && (
                      <span className="text-xs leading-none font-semibold text-navy/70">
                        {bookingPicker.bookedLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-navy/30 bg-surface px-6 py-8 text-center text-base leading-normal text-navy/70">
              {bookingPicker.selectDatePrompt}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentPicker;
