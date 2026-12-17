import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import AppointmentPicker from "@/components/booking/AppointmentPicker";
import InquiryForm from "@/components/booking/InquiryForm";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import {
  bookingFields,
  bookingSection,
  bookingServiceNote,
  bookingServiceOptions,
  type BookingFieldKey,
} from "@/content/booking";
import { uiText } from "@/content/site";

// The contact form on the same page already uses ids like "name", so ids are prefixed.
const ID_PREFIX = "booking-";

const field = (key: BookingFieldKey) => {
  const item = bookingFields.find((f) => f.key === key)!;
  return {
    id: `${ID_PREFIX}${item.key}`,
    name: item.key,
    label: item.label,
    placeholder: item.placeholder,
    required: item.required,
    labelSuffix: item.required ? undefined : bookingSection.optionalLabel,
  };
};

const maxLengthOf = (key: BookingFieldKey) =>
  bookingFields.find((f) => f.key === key)!.maxLength;

// Input attributes per text field (type, autocomplete, …)
const inputs: {
  key: BookingFieldKey;
  props: ComponentPropsWithoutRef<"input">;
}[] = [
  { key: "name", props: { autoComplete: "name" } },
  {
    key: "email",
    props: {
      type: "email",
      autoComplete: "email",
      inputMode: "email",
    },
  },
  { key: "phone", props: { type: "tel", autoComplete: "tel" } },
  {
    key: "address",
    props: { autoComplete: "street-address" },
  },
  { key: "company", props: { autoComplete: "organization" } },
  {
    key: "designation",
    props: { autoComplete: "organization-title" },
  },
  {
    key: "website",
    props: { autoComplete: "url", inputMode: "url" },
  },
];

type BookingFormProps = {
  className?: string;
  header: ReactNode;
};

const BookingForm = ({ className, header }: BookingFormProps) => {
  return (
    <InquiryForm className={className}>
      {header}
      <div className="border-t border-navy/10" />

      <AppointmentPicker />
      <div className="border-t border-navy/10" />

      <div className="grid gap-5 sm:grid-cols-2">
        {inputs.map(({ key, props }) => (
          <Input
            key={key}
            {...field(key)}
            maxLength={maxLengthOf(key)}
            {...props}
          />
        ))}
        <Select
          {...field("service")}
          options={bookingServiceOptions}
          wrapperClassName="sm:col-span-2"
        />
        <p className="-mt-2 text-sm leading-relaxed text-navy/70 sm:col-span-2">
          {bookingServiceNote.text}{" "}
          <a
            href={bookingServiceNote.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded font-semibold text-primary-dark underline-offset-2 hover:underline"
          >
            {bookingServiceNote.link.label}
            <ExternalLink aria-hidden="true" className="size-3.5" />
            <span className="sr-only"> {uiText.opensInNewTab}</span>
          </a>
        </p>
      </div>

      <Textarea
        {...field("details")}
        maxLength={maxLengthOf("details")}
        rows={5}
      />
    </InquiryForm>
  );
};

export default BookingForm;
