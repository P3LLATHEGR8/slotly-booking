import type { Metadata } from "next";
import { Suspense } from "react";
import BookingExperience from "./booking-experience";

export const metadata: Metadata = {
  title: "Book an appointment",
  description:
    "Choose a sample service, provider, date, and time in the SLOTLY booking demonstration.",
};

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <main className="grid min-h-[65vh] place-items-center bg-[#f7f8f6] px-5">
          <p aria-live="polite" className="text-sm text-[#718185]">
            Preparing the booking experience…
          </p>
        </main>
      }
    >
      <BookingExperience />
    </Suspense>
  );
}
