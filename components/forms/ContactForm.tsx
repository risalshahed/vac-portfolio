"use client";

import { useActionState, useEffect, useRef } from "react";
import { CircleCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import {
  contactForm,
  contactTopics,
  HONEYPOT_FIELD,
  industryOptions,
  teamSizeOptions,
  type ContactTopic,
} from "@/content/contact";
import { submitContact } from "@/lib/actions/contact";
import type { ContactField, ContactFormState } from "@/types/contact";

type ContactFormProps = {
  /** Preselected "What do you need?" option, e.g. from ?topic=audit. */
  defaultTopic?: ContactTopic;
};

const initialState: ContactFormState = { status: "idle" };

// Visual order, used to focus the first invalid field.
const FIELD_ORDER: ContactField[] = [
  "topic",
  "name",
  "email",
  "company",
  "website",
  "industry",
  "teamSize",
  "message",
];

const ContactForm = ({ defaultTopic }: ContactFormProps) => {
  const [state, formAction, isPending] = useActionState(
    submitContact,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const alertRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const isError = state.status === "error";
  const errors = isError ? state.fieldErrors : {};
  const values = isError ? state.values : {};
  const { fields } = contactForm;

  // Move focus to what changed so keyboard and screen-reader users notice it.
  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
      return;
    }
    if (state.status !== "error") return;

    const firstInvalid = FIELD_ORDER.find((field) => state.fieldErrors[field]);
    const target = firstInvalid
      ? formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
      : alertRef.current;
    target?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border border-primary/30 bg-primary/5 p-6 sm:p-8"
      >
        <CircleCheck aria-hidden="true" className="size-8 text-primary" />
        <h2
          ref={successRef}
          tabIndex={-1}
          className="mt-4 text-2xl font-bold tracking-tight text-navy focus:outline-none"
        >
          {contactForm.successTitle}
        </h2>
        <p className="mt-2 leading-relaxed text-navy/80">
          {contactForm.successMessage}
        </p>
      </div>
    );
  }

  const alertMessage = isError
    ? (state.message ?? contactForm.errorSummary)
    : undefined;

  return (
    <form ref={formRef} action={formAction} noValidate className="grid gap-5">
      {alertMessage && (
        <p
          ref={alertRef}
          role="alert"
          tabIndex={-1}
          className="rounded-lg border border-red-700/30 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 focus:outline-none"
        >
          {alertMessage}
        </p>
      )}

      <Select
        name="topic"
        label={fields.topic.label}
        placeholder={fields.topic.placeholder}
        options={[...contactTopics]}
        defaultValue={values.topic ?? defaultTopic}
        error={errors.topic}
        required
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          name="name"
          label={fields.name.label}
          autoComplete="name"
          defaultValue={values.name}
          error={errors.name}
          maxLength={100}
          required
        />
        <Input
          name="email"
          type="email"
          label={fields.email.label}
          autoComplete="email"
          inputMode="email"
          defaultValue={values.email}
          error={errors.email}
          maxLength={254}
          required
        />
        <Input
          name="company"
          label={fields.company.label}
          autoComplete="organization"
          defaultValue={values.company}
          error={errors.company}
          maxLength={120}
          required
        />
        <Input
          name="website"
          type="text"
          label={fields.website.label}
          labelSuffix={contactForm.optionalLabel}
          placeholder={fields.website.placeholder}
          autoComplete="url"
          inputMode="url"
          defaultValue={values.website}
          error={errors.website}
          maxLength={200}
        />
        <Select
          name="industry"
          label={fields.industry.label}
          placeholder={fields.industry.placeholder}
          options={[...industryOptions]}
          defaultValue={values.industry}
          error={errors.industry}
          required
        />
        <Select
          name="teamSize"
          label={fields.teamSize.label}
          placeholder={fields.teamSize.placeholder}
          options={[...teamSizeOptions]}
          defaultValue={values.teamSize}
          error={errors.teamSize}
          required
        />
      </div>

      <Textarea
        name="message"
        label={fields.message.label}
        hint={fields.message.hint}
        defaultValue={values.message}
        error={errors.message}
        maxLength={5000}
        rows={6}
        required
      />

      {/* Honeypot: hidden from people and assistive tech, filled by bots. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] size-px overflow-hidden"
      >
        <label htmlFor={HONEYPOT_FIELD}>{contactForm.honeypotLabel}</label>
        <input
          id={HONEYPOT_FIELD}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div>
        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          aria-disabled={isPending}
          className="w-full sm:w-auto"
        >
          {isPending ? contactForm.pendingLabel : contactForm.submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
