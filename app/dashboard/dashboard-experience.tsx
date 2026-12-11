"use client";

import { useState } from "react";
import Link from "next/link";
import { useBookings } from "@/components/booking-provider";
import { getProviderById, getServiceById } from "@/lib/booking-data";
import {
  formatAppointmentDate,
  formatPrice,
  formatTime,
} from "@/lib/booking-utils";
import type { Booking } from "@/lib/booking-types";

function BookingCard({
  booking,
  onCancel,
}: {
  booking: Booking;
  onCancel: (reference: string) => void;
}) {
  const [confirmingCancellation, setConfirmingCancellation] = useState(false);
  const service = getServiceById(booking.serviceId);
  const provider = getProviderById(booking.providerId);

  if (!service || !provider) return null;

  return (
    <article className="rounded-[22px] border border-[#e1e8e5] bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1.5 text-[11px] font-medium ${
                booking.status === "confirmed"
                  ? "bg-[#e6f4ef] text-[#24765c]"
                  : "bg-[#f0f2f1] text-[#748185]"
              }`}
            >
              {booking.status === "confirmed" ? "Confirmed · demo" : "Cancelled"}
            </span>
            <span className="text-[11px] text-[#879396]">
              Reference {booking.reference}
            </span>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-[#18323b]">
            {service.name}
          </h3>
          <p className="mt-1 text-sm text-[#6a7a7e]">
            with {provider.name}
          </p>
        </div>
        <div className="rounded-2xl bg-[#f3f7f5] px-4 py-3 sm:min-w-48">
          <p className="text-xs font-medium text-[#29434b]">
            {formatAppointmentDate(booking.date)}
          </p>
          <p className="mt-1 text-xs text-[#728185]">
            {formatTime(booking.time)} · {service.durationMinutes} minutes
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4 border-t border-[#edf0ef] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-[#728185]">Sample appointment price</p>
          <p className="mt-1 font-semibold text-[#18323b]">
            {formatPrice(service.price)}
          </p>
        </div>
        {booking.status === "confirmed" && !confirmingCancellation && (
          <button
            type="button"
            onClick={() => setConfirmingCancellation(true)}
            className="min-h-11 rounded-full border border-[#e1e8e5] px-5 text-xs font-medium text-[#66777b] transition-colors hover:border-[#c98579] hover:text-[#a1463b]"
          >
            Cancel demo booking
          </button>
        )}
        {booking.status === "confirmed" && confirmingCancellation && (
          <div className="flex flex-col gap-3 sm:items-end">
            <p className="text-xs text-[#66777b]">
              Cancel this saved demo appointment?
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmingCancellation(false)}
                className="min-h-10 rounded-full border border-[#dce5e2] px-4 text-xs text-[#53676c]"
              >
                Keep booking
              </button>
              <button
                type="button"
                onClick={() => {
                  onCancel(booking.reference);
                  setConfirmingCancellation(false);
                }}
                className="min-h-10 rounded-full bg-[#a1463b] px-4 text-xs font-medium text-white transition-colors hover:bg-[#873b32]"
              >
                Confirm cancellation
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function DashboardExperience() {
  const { bookings, cancelBooking, isReady, storageNotice } = useBookings();
  const [actionError, setActionError] = useState("");
  const sortedBookings = [...bookings].sort((a, b) => {
    const dateOrder = a.date.localeCompare(b.date);
    return dateOrder || a.time.localeCompare(b.time);
  });
  const upcoming = sortedBookings.filter(
    (booking) => booking.status === "confirmed"
  );
  const cancelled = sortedBookings.filter(
    (booking) => booking.status === "cancelled"
  );

  const handleCancel = (reference: string) => {
    setActionError("");
    try {
      cancelBooking(reference);
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "The booking could not be updated. Please try again."
      );
    }
  };

  return (
    <main className="min-h-[65vh] bg-[#f7f8f6]">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#16847c]">
          Your SLOTLY space
        </p>
        <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-medium tracking-[-0.05em] text-[#18323b] sm:text-4xl">
              My bookings
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6a7a7e]">
              Demo appointments saved in this browser. There is no account or
              external booking service connected.
            </p>
          </div>
          <Link
            href="/booking"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#18323b] px-6 text-sm font-medium text-white transition-colors hover:bg-[#244b54]"
          >
            Book an appointment
          </Link>
        </div>

        {storageNotice && (
          <p
            role="status"
            className="mt-6 rounded-xl border border-[#ead8b9] bg-[#fff8e9] px-4 py-3 text-sm text-[#795e34]"
          >
            {storageNotice}
          </p>
        )}
        {actionError && (
          <p
            role="alert"
            className="mt-6 rounded-xl bg-[#fff1ee] px-4 py-3 text-sm text-[#a1463b]"
          >
            {actionError}
          </p>
        )}

        {!isReady ? (
          <div
            aria-live="polite"
            className="mt-10 rounded-[24px] border border-[#e1e8e5] bg-white px-6 py-16 text-center text-sm text-[#718185]"
          >
            Loading your saved demo bookings…
          </div>
        ) : bookings.length === 0 ? (
          <div className="mt-10 rounded-[24px] border border-dashed border-[#cbd8d4] bg-white px-6 py-16 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f2ef] text-[#167f78]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-6 w-6"
              >
                <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
                <path d="M7.5 3.5v3M16.5 3.5v3M4 9.5h16M8 13h3M8 16h6" />
              </svg>
            </span>
            <h2 className="mt-5 text-xl font-semibold text-[#18323b]">
              Nothing on your calendar yet.
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#748387]">
              Your saved demo appointments will appear here. Start with a
              service that feels right for you.
            </p>
            <Link
              href="/#services"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-[#dce5e2] px-5 text-sm font-medium text-[#167f78] transition-colors hover:bg-[#f1f8f5]"
            >
              Browse services
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            <section aria-labelledby="upcoming-bookings-heading">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2
                  id="upcoming-bookings-heading"
                  className="text-lg font-semibold text-[#18323b]"
                >
                  Upcoming
                </h2>
                <span className="rounded-full bg-[#e6f2ef] px-3 py-1.5 text-xs font-medium text-[#167f78]">
                  {upcoming.length}
                </span>
              </div>
              {upcoming.length > 0 ? (
                <div className="space-y-4">
                  {upcoming.map((booking) => (
                    <BookingCard
                      key={booking.reference}
                      booking={booking}
                      onCancel={handleCancel}
                    />
                  ))}
                </div>
              ) : (
                <p className="rounded-2xl border border-[#e1e8e5] bg-white p-5 text-sm text-[#748387]">
                  No upcoming demonstration appointments.
                </p>
              )}
            </section>

            {cancelled.length > 0 && (
              <section aria-labelledby="cancelled-bookings-heading">
                <h2
                  id="cancelled-bookings-heading"
                  className="mb-4 text-lg font-semibold text-[#18323b]"
                >
                  Cancelled
                </h2>
                <div className="space-y-4">
                  {cancelled.map((booking) => (
                    <BookingCard
                      key={booking.reference}
                      booking={booking}
                      onCancel={handleCancel}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
