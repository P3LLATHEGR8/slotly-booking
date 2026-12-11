import type { Metadata } from "next";
import { Suspense } from "react";
import BookingConfirmationExperience from "./booking-confirmation-experience";

export const metadata: Metadata = {
  title: "Booking confirmation",
  description:
    "Review the details of your locally saved SLOTLY demonstration appointment.",
};

async function ConfirmationContent({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  return <BookingConfirmationExperience reference={reference} />;
}

export default function BookingConfirmationPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="grid min-h-[65vh] place-items-center bg-[#f7f8f6] px-5">
          <p aria-live="polite" className="text-sm text-[#718185]">
            Loading your confirmation…
          </p>
        </main>
      }
    >
      <ConfirmationContent params={params} />
    </Suspense>
  );
}
