// Shared appointment booking logic (used on both client and server). No Node-only imports here.
//
// Time zones:
// - Business hours are defined in the business time zone (BOOKING_CONFIG, Asia/Dhaka).
// - Each slot is a UTC instant (ISO string, e.g. "2026-11-19T07:30:00.000Z").
// - DATABASE (phase 2): store the booking time in UTC (this ISO string / a UTC timestamp column),
//   never as local time. The frontend always converts it to the viewer's own time zone, so a
//   visitor in New York, London or Dhaka each sees the same slot in their local time.
//
// TODO (backend): BOOKING_CONFIG from admin/DB; booked slots from getBookedSlots().

export const BOOKING_CONFIG = {
  timeZone: "Asia/Dhaka",
  // Fixed offset is only safe for zones WITHOUT DST (Asia/Dhaka has none)
  utcOffsetMinutes: 6 * 60,
  // Business hours (business time zone). Last slot start = closeMinutes - slotMinutes
  openMinutes: 10 * 60,
  closeMinutes: 22 * 60,
  slotMinutes: 30,
} as const;

const DAY_MS = 24 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;

// Viewer's local calendar date (Y-M-D only)
export type LocalDate = { year: number; month: number; day: number }; // month 0-11

export const toLocalDate = (d: Date): LocalDate => {
  return { year: d.getFullYear(), month: d.getMonth(), day: d.getDate() };
};

export const sameLocalDate = (a: LocalDate, b: LocalDate) => {
  return a.year === b.year && a.month === b.month && a.day === b.day;
};

export const compareLocalDate = (a: LocalDate, b: LocalDate) => {
  return a.year - b.year || a.month - b.month || a.day - b.day;
};

export const localDateKey = (d: LocalDate) => {
  return `${d.year}-${String(d.month + 1).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
};

// All slots (UTC ms) of one business day
const businessDaySlots = (
  year: number,
  month: number,
  day: number,
): number[] => {
  const { utcOffsetMinutes, openMinutes, closeMinutes, slotMinutes } =
    BOOKING_CONFIG;
  // UTC instant of business-time-zone midnight
  const midnightUtc = Date.UTC(year, month, day) - utcOffsetMinutes * MINUTE_MS;
  const slots: number[] = [];
  for (let m = openMinutes; m + slotMinutes <= closeMinutes; m += slotMinutes) {
    slots.push(midnightUtc + m * MINUTE_MS);
  }
  return slots;
};

// All slots that fall on a viewer's local date, sorted. Because of the time-zone difference a local
// date can contain slots from two business days, so check the day before and after as well.
export const slotsForLocalDate = (date: LocalDate): number[] => {
  const result: number[] = [];
  for (let offset = -1; offset <= 1; offset++) {
    const bizDay = new Date(
      Date.UTC(date.year, date.month, date.day) + offset * DAY_MS,
    );
    for (const slot of businessDaySlots(
      bizDay.getUTCFullYear(),
      bizDay.getUTCMonth(),
      bizDay.getUTCDate(),
    )) {
      if (sameLocalDate(toLocalDate(new Date(slot)), date)) result.push(slot);
    }
  }
  return result.sort((a, b) => a - b);
};

// Bookable = in the future and not already booked
export const isSlotBookable = (
  slotMs: number,
  nowMs: number,
  booked: ReadonlySet<string>,
) => {
  return slotMs > nowMs && !booked.has(new Date(slotMs).toISOString());
};

// Server-side validation: is this a valid slot on our grid?
export const isValidSlot = (iso: string): boolean => {
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return false;
  const { utcOffsetMinutes, openMinutes, closeMinutes, slotMinutes } =
    BOOKING_CONFIG;
  const bizMinutes = Math.round(
    ((ms + utcOffsetMinutes * MINUTE_MS) % DAY_MS) / MINUTE_MS,
  );
  return (
    ms % (slotMinutes * MINUTE_MS) === 0 &&
    bizMinutes >= openMinutes &&
    bizMinutes + slotMinutes <= closeMinutes
  );
};

// TODO: fetch booked slots (UTC ISO) from the DB. Empty for now.
export const getBookedSlots = async (): Promise<string[]> => {
  return [];
};

// ---------- Formatting ----------

// "GMT+6 / Dhaka". Without timeZone → viewer's browser time zone
export const timeZoneLabel = (timeZone?: string, at: Date = new Date()) => {
  const tz = timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  const offset =
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      timeZoneName: "shortOffset",
    })
      .formatToParts(at)
      .find((p) => p.type === "timeZoneName")?.value ?? "";
  const city = tz.split("/").pop()?.replace(/_/g, " ") ?? tz;
  return offset ? `${offset} / ${city}` : city;
};

export const formatSlotTime = (slotMs: number, timeZone?: string) => {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone,
  }).format(new Date(slotMs));
};

// "Thursday, 19 November 2026"
export const formatSlotDate = (slotMs: number, timeZone?: string) => {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(new Date(slotMs));
};

// "Thursday, 19 November 2026 · 1:30 PM (GMT+6 / Dhaka)"
export const formatSlotFull = (slotMs: number, timeZone?: string) => {
  return `${formatSlotDate(slotMs, timeZone)} · ${formatSlotTime(slotMs, timeZone)} (${timeZoneLabel(timeZone, new Date(slotMs))})`;
};

// ---------- Calendar (.ics) file ----------

const icsDate = (ms: number) => {
  return new Date(ms)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
};

const icsEscape = (value: string) => {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
};

export const buildIcs = ({
  slot,
  title,
  description,
  organizer,
}: {
  slot: string;
  title: string;
  description?: string;
  /** Used in PRODID, e.g. the business name. */
  organizer: string;
}) => {
  const start = Date.parse(slot);
  const end = start + BOOKING_CONFIG.slotMinutes * MINUTE_MS;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${organizer}//Booking//EN`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${icsDate(start)}-${start.toString(36)}@booking`,
    `DTSTAMP:${icsDate(Date.now())}`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    `SUMMARY:${icsEscape(title)}`,
    ...(description ? [`DESCRIPTION:${icsEscape(description)}`] : []),
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsEscape(title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
};
