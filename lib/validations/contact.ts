import { z } from "zod";
import {
  contactForm,
  contactTopics,
  industryOptions,
  teamSizeOptions,
} from "@/content/contact";

const { errors } = contactForm;

/** Allowed values, taken from the same options the form renders. */
const valuesOf = <T extends string>(options: readonly { value: T }[]) => {
  return options.map((option) => option.value);
};

// Bare domains ("yourbrand.com") or full http(s) URLs.
const WEBSITE_PATTERN = /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+([/?#]\S*)?$/i;

export const contactSchema = z.object({
  topic: z.enum(valuesOf(contactTopics), { error: errors.topic }),
  name: z.string().trim().min(1, errors.name).max(100, errors.nameTooLong),
  email: z.string().trim().max(254, errors.email).pipe(z.email(errors.email)),
  company: z
    .string()
    .trim()
    .min(1, errors.company)
    .max(120, errors.companyTooLong),
  website: z
    .string()
    .trim()
    .max(200, errors.website)
    .refine((value) => value === "" || WEBSITE_PATTERN.test(value), {
      error: errors.website,
    })
    .transform((value) => value || undefined),
  industry: z.enum(valuesOf(industryOptions), { error: errors.industry }),
  teamSize: z.enum(valuesOf(teamSizeOptions), { error: errors.teamSize }),
  message: z
    .string()
    .trim()
    .min(10, errors.message)
    .max(5000, errors.messageTooLong),
});

export type ContactInput = z.infer<typeof contactSchema>;
