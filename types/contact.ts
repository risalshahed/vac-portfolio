export type ContactField =
  | "topic"
  | "name"
  | "email"
  | "company"
  | "website"
  | "industry"
  | "teamSize"
  | "message";

/** Raw submitted strings, echoed back so the form keeps them after an error. */
export type ContactFormValues = Partial<Record<ContactField, string>>;

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      /** Set when the email could not be sent; field errors are empty then. */
      message?: string;
      fieldErrors: Partial<Record<ContactField, string>>;
      values: ContactFormValues;
    };
