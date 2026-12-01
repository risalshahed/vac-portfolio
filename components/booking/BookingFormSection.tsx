import BookingForm from "@/components/booking/BookingForm";
import Section from "@/components/layout/Section";
import { bookingSection } from "@/content/booking";

const TITLE_ID = "booking-title";

// "Book a call" calendar + inquiry form section.
const BookingFormSection = () => {
  return (
    <Section
      id={bookingSection.id}
      labelledBy={TITLE_ID}
      tone="surface"
      size="narrow"
    >
      <BookingForm
        className="flex flex-col gap-7 rounded-xl border border-navy/10 bg-white p-6 sm:p-8 lg:p-10"
        header={
          <div className="flex flex-col gap-2">
            <h2
              id={TITLE_ID}
              className="text-2xl font-bold tracking-tight text-navy sm:text-3xl"
            >
              {bookingSection.title}
            </h2>
            <p className="leading-relaxed text-navy/75">
              {bookingSection.intro}
            </p>
          </div>
        }
      />
    </Section>
  );
};

export default BookingFormSection;
