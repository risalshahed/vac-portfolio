// Successful booking details (for the client-side confirmation modal)
export type BookingSummary = {
  name: string;
  /** UTC ISO string */
  slot: string;
  service: string;
  confirmationSent: boolean;
};

export type InquiryState = {
  status: "idle" | "success" | "error";
  message: string;
  booking?: BookingSummary;
};
