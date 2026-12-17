// Server-only: never import from a "use client" file.
import type { BookingFieldKey } from "@/content/booking";
import { getDb } from "@/lib/db";
import { Prisma } from "@/lib/generated/prisma/client";

/** Upcoming booked slots as UTC ISO strings. No personal data. */
export const getBookedSlots = async (): Promise<string[]> => {
  const bookings = await getDb().booking.findMany({
    where: { slotUtc: { gt: new Date() } },
    select: { slotUtc: true },
    orderBy: { slotUtc: "asc" },
  });
  return bookings.map((booking) => booking.slotUtc.toISOString());
};

type NewBooking = {
  /** UTC ISO string */
  slot: string;
  timeZone?: string;
  data: Record<BookingFieldKey, string>;
};

/**
 * Saves a booking. The unique index on the slot decides who gets it, so two
 * people submitting at the same moment can't both succeed.
 */
export const saveBooking = async ({
  slot,
  timeZone,
  data,
}: NewBooking): Promise<"saved" | "taken"> => {
  try {
    await getDb().booking.create({
      data: {
        ...data,
        designation: data.designation || null,
        website: data.website || null,
        slotUtc: new Date(slot),
        timeZone,
      },
    });
    return "saved";
  } catch (error) {
    const isDuplicate =
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002";
    if (isDuplicate) return "taken";
    throw error;
  }
};
