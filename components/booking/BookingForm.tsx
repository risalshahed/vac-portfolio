import type { ComponentPropsWithoutRef, ReactNode } from "react";
import AppointmentPicker from "@/components/booking/AppointmentPicker";
import InquiryForm from "@/components/booking/InquiryForm";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import {
  bookingFields,
  bookingSection,
  bookingServiceOptions,
  type BookingFieldKey,
} from "@/content/booking";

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

// Input attributes per text field (type, autocomplete, …)
const inputs: {
  key: BookingFieldKey;
  props: ComponentPropsWithoutRef<"input">;
}[] = [
  { key: "name", props: { autoComplete: "name", maxLength: 100 } },
  {
    key: "email",
    props: {
      type: "email",
      autoComplete: "email",
      inputMode: "email",
      maxLength: 254,
    },
  },
  { key: "phone", props: { type: "tel", autoComplete: "tel", maxLength: 40 } },
  {
    key: "address",
    props: { autoComplete: "street-address", maxLength: 200 },
  },
  { key: "company", props: { autoComplete: "organization", maxLength: 120 } },
  {
    key: "designation",
    props: { autoComplete: "organization-title", maxLength: 100 },
  },
  {
    key: "website",
    props: { autoComplete: "url", inputMode: "url", maxLength: 200 },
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

      {/* TODO: when a DB exists → bookedSlots={await getBookedSlots()} */}
      <AppointmentPicker />
      <div className="border-t border-navy/10" />

      <div className="grid gap-5 sm:grid-cols-2">
        {inputs.map(({ key, props }) => (
          <Input key={key} {...field(key)} {...props} />
        ))}
        <Select
          {...field("service")}
          options={bookingServiceOptions}
          wrapperClassName="sm:col-span-2"
        />
      </div>

      <Textarea {...field("details")} maxLength={1000} rows={5} />
    </InquiryForm>
  );
};

export default BookingForm;
