"use server";

import { contactForm, HONEYPOT_FIELD } from "@/content/contact";
import { sendContactEmail } from "@/lib/email/sendContactEmail";
import { contactSchema } from "@/lib/validations/contact";
import type {
  ContactField,
  ContactFormState,
  ContactFormValues,
} from "@/types/contact";

const FIELDS: ContactField[] = [
  "topic",
  "name",
  "email",
  "company",
  "website",
  "industry",
  "teamSize",
  "message",
];

const readValues = (formData: FormData): ContactFormValues => {
  const values: ContactFormValues = {};
  for (const field of FIELDS) {
    const value = formData.get(field);
    values[field] = typeof value === "string" ? value : "";
  }
  return values;
};

export const submitContact = async (
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> => {
  // Bots fill every field; pretend it worked so they don't retry.
  const honeypot = formData.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { status: "success" };
  }

  const values = readValues(formData);
  const parsed = contactSchema.safeParse(values);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      fieldErrors[field] ??= issue.message;
    }
    return { status: "error", fieldErrors, values };
  }

  const sent = await sendContactEmail(parsed.data);
  if (!sent) {
    return {
      status: "error",
      message: contactForm.sendError,
      fieldErrors: {},
      values,
    };
  }

  return { status: "success" };
};
