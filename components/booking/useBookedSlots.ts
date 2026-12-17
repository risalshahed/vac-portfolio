import { useSyncExternalStore } from "react";

const NO_SLOTS: ReadonlySet<string> = new Set();

let bookedSlots = NO_SLOTS;
const listeners = new Set<() => void>();

/**
 * Reloads the booked slots. If it fails the last known list is kept; the server
 * still rejects a slot that is already taken.
 */
export const refreshBookedSlots = async () => {
  try {
    const response = await fetch("/api/booked-slots", { cache: "no-store" });
    if (!response.ok) return;
    const { slots } = (await response.json()) as { slots: string[] };
    bookedSlots = new Set(slots);
    listeners.forEach((notify) => notify());
  } catch {
    // Offline or server error: keep the last known list.
  }
};

const onVisible = () => {
  if (document.visibilityState === "visible") void refreshBookedSlots();
};

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  document.addEventListener("visibilitychange", onVisible);
  void refreshBookedSlots();
  return () => {
    listeners.delete(notify);
    document.removeEventListener("visibilitychange", onVisible);
  };
};

/** Booked slots (UTC ISO), loaded on mount and when the tab is shown again. */
export const useBookedSlots = () => {
  return useSyncExternalStore(
    subscribe,
    () => bookedSlots,
    () => NO_SLOTS,
  );
};
