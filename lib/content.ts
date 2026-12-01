import { site } from "@/content/site";
import type { Cta } from "@/types/content";

// Helpers that keep founder-facing "TODO:" placeholders off the live site.

const TODO_START = /^\s*TODO\b/i;

/** True when the string is a placeholder ("TODO: …"). */
export const isTodo = (value: unknown): boolean => {
  return typeof value === "string" && TODO_START.test(value);
};

/** False for missing, empty or "TODO…" strings. */
export const isFilled = (value: string | null | undefined): value is string => {
  return typeof value === "string" && value.trim() !== "" && !isTodo(value);
};

/** Returns the value when filled, otherwise the fallback. */
export const filledOr = <T>(value: string | null | undefined, fallback: T) => {
  return isFilled(value) ? value : fallback;
};

/**
 * True when no string anywhere in the value (nested objects/arrays included)
 * is empty or a "TODO…" placeholder.
 */
export const isFilledDeep = (value: unknown): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return isFilled(value);
  if (Array.isArray(value)) return value.every(isFilledDeep);
  if (typeof value === "object")
    return Object.values(value).every(isFilledDeep);
  return true;
};

/** Keeps only the items that contain no placeholders. */
export const filled = <T>(items: readonly T[] | null | undefined): T[] => {
  return (items ?? []).filter(isFilledDeep);
};

/** Absolute http(s) URL or protocol-relative URL. */
export const isExternalUrl = (href: string) => /^(https?:)?\/\//i.test(href);

export const CONTACT_PATH = "/contact";

/** Where every "Book a call" button should point. */
export const getBookingHref = () => filledOr(site.bookingUrl, CONTACT_PATH);

/** Points CTAs marked `booking: true` at the booking link. */
export const resolveCta = (cta: Cta): Cta => {
  if (!cta.booking) return cta;
  const href = getBookingHref();
  return { ...cta, href, external: isExternalUrl(href) };
};
