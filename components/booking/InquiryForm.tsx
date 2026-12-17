"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { Send } from "lucide-react";
import BookingConfirmation from "@/components/booking/BookingConfirmation";
import { refreshBookedSlots } from "@/components/booking/useBookedSlots";
import Button from "@/components/ui/Button";
import { bookingSection } from "@/content/booking";
import { sendInquiry } from "@/lib/actions/booking";
import { cn } from "@/lib/utils";
import type { InquiryState } from "@/types/booking";

const initialState: InquiryState = { status: "idle", message: "" };

type InquiryFormProps = {
  className?: string;
  children: ReactNode;
};

// <form> + submit button + status message. Fields come in as children.
const InquiryForm = ({ className, children }: InquiryFormProps) => {
  const [state, formAction, pending] = useActionState(
    sendInquiry,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Success → clear the form and open the modal. Error → keep what the user typed
  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      if (state.booking && !dialogRef.current?.open)
        dialogRef.current?.showModal();
    }
    // Show the slot that was just booked (by this visitor or someone else)
    if (state.status !== "idle") void refreshBookedSlots();
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      // With JS, submit manually so React does NOT auto-reset the form on error
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className={className}
    >
      {children}

      <Button
        type="submit"
        size="lg"
        disabled={pending}
        aria-disabled={pending}
        className="w-full"
      >
        <Send className="size-5" aria-hidden="true" />
        {pending ? bookingSection.pendingLabel : bookingSection.submitLabel}
      </Button>

      <p
        aria-live="polite"
        className={cn(
          "text-center leading-normal font-medium",
          state.status === "error" ? "text-red-700" : "text-green-800",
          !state.message && "hidden",
        )}
      >
        {state.message}
      </p>

      <BookingConfirmation
        ref={dialogRef}
        booking={state.booking}
        onBookAnother={() => {
          dialogRef.current?.close();
          formRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }}
      />
    </form>
  );
};

export default InquiryForm;
