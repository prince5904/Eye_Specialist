import { BookingWizardClient } from "@/components/booking/BookingWizardClient";

export const metadata = {
  title: "Book Consultation",
  description:
    "Schedule an ophthalmology consultation online with real-time doctor availability and instant confirmation.",
};

export default function BookPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto mb-10 max-w-3xl text-center space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Smart Appointment Scheduling
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          Book Your Eye Consultation
        </h1>
        <p className="text-base text-ink-secondary">
          Select your service, specialist, and preferred time slot with live
          clinic availability and instant confirmation.
        </p>
      </div>

      <BookingWizardClient />
    </div>
  );
}
