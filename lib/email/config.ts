// Server-only: never import from a "use client" file.

/** Env vars the contact form needs before it can send email. */
export const CONTACT_EMAIL_ENV_VARS = [
  "RESEND_API_KEY",
  "CONTACT_TO_EMAIL",
  "CONTACT_FROM_EMAIL",
] as const;

type ContactEmailConfig = { apiKey: string; to: string; from: string };

/** Returns the Resend settings, or null when any env var is missing. */
export const getContactEmailConfig = (): ContactEmailConfig | null => {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !to || !from) return null;
  return { apiKey, to, from };
};

/**
 * Whether /contact shows the form. /contact is static, so this is read at
 * build time: rebuild after adding or changing the env vars.
 */
export const isContactEmailConfigured = () => getContactEmailConfig() !== null;
