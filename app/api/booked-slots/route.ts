import { connection } from "next/server";
import { getBookedSlots } from "@/lib/bookingStore";

// Read by the calendar in the browser, so /contact itself stays static.
export const GET = async () => {
  await connection();
  const headers = { "Cache-Control": "no-store" };
  try {
    return Response.json({ slots: await getBookedSlots() }, { headers });
  } catch (error) {
    console.error("[booking] Failed to load booked slots", error);
    return Response.json({ slots: [] }, { status: 503, headers });
  }
};
