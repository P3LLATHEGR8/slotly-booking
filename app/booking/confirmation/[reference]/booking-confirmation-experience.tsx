"use client";

import Link from "next/link";
import { useBookings } from "@/components/booking-provider";
import { getProviderById, getServiceById } from "@/lib/booking-data";
import {
  formatAppointmentDate,
  formatPrice,
  formatTime,
} from "@/lib/booking-utils";

export default function BookingConfirmationExperience({
  reference,
}: {
  reference: string;
}) {
  const { bookings, isReady } = useBookings();

  if (!isReady) {
    return (
      <main className="grid min-h-[65vh] place-items-center bg-[#f7f8f6] px-5">
        <p aria-live="polite" className="text-sm text-[#718185]">
          Loading your saved demo appointment…
        </p>
      </main>
    );
  }

  const booking = bookings.find((item) => item.reference === reference);
  const service = booking ? getServiceById(booking.serviceId) : undefined;
  const provider = booking ? getProviderById(booking.providerId) : undefined;

  if (!booking || !service || !provider) {
    return (
      <main className="grid min-h-[65vh] place-items-center bg-[#f7f8f6] px-5 py-16">
        <section className="max-w-xl rounded-[28px] border border-[#e1e8e5] bg-white p-7 text-center sm:p-10">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2f5f3] text-[#728185]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-6 w-6"
            >
              <path d="M12 8v4m0 4h.01M4.9 19h14.2a1.5 1.5 0 0 0 1.3-2.2L13.3 4.5a1.5 1.5 0 0 0-2.6 0L3.6 16.8A1.5 1.5 0 0 0 4.9 19Z" />
            </svg>
          </span>
          <h1 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-[#18323b]">
            No saved demo booking found.
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#748387]">
            This confirmation is available in the browser where the demo
            booking was created. No external appointment has been made.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/booking"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#18323b] px-5 text-sm font-medium text-white"
            >
              Start a booking
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#dce5e2] px-5 text-sm font-medium text-[#40545b]"
            >
              Return home
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const cancelled = booking.status === "cancelled";

  return (
    <main className="bg-[#f7f8f6] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
      <section className="mx-auto max-w-3xl rounded-[28px] border border-[#e1e8e5] bg-white p-6 sm:p-10 lg:p-12">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f2ef] text-[#167f78]">
          {cancelled ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-6 w-6"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-6 w-6"
            >
              <path d="m5 12 4.2 4.2L19 6.5" />
            </svg>
          )}
        </div>
        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#16847c]">
          {cancelled ? "Demo booking cancelled" : "Demo booking saved"}
        </p>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.05em] text-[#18323b] sm:text-4xl">
          {cancelled ? "This appointment is cancelled." : "You’ve made a little time."}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-[#6a7a7e]">
          {cancelled
            ? "This demonstration booking has been marked cancelled in this browser."
            : "Your sample appointment details are saved in this browser. No real appointment, notification, or payment has been created."}
        </p>

        <div className="mt-8 rounded-2xl bg-[#f4f7f5] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e9e6] pb-4">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#819093]">
                Demo reference
              </p>
              <p className="mt-1 font-semibold tracking-[0.08em] text-[#18323b]">
                {booking.reference}
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                cancelled
                  ? "bg-[#e9ecea] text-[#6f7c80]"
                  : "bg-[#e2f1ee] text-[#167f78]"
              }`}
            >
              {cancelled ? "Cancelled · demo" : "Saved · demo"}
            </span>
          </div>

          <dl className="mt-4 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#819093]">
                Service
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#29434b]">
                {service.name}
              </dd>
              <dd className="mt-1 text-xs text-[#7b898c]">
                {service.durationMinutes} minutes · {formatPrice(service.price)}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#819093]">
                Provider
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#29434b]">
                {provider.name}
              </dd>
              <dd className="mt-1 text-xs text-[#7b898c]">{provider.title}</dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#819093]">
                Date and time
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#29434b]">
                {formatAppointmentDate(booking.date)}
              </dd>
              <dd className="mt-1 text-xs text-[#7b898c]">
                {formatTime(booking.time)}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#819093]">
                Booked for
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#29434b]">
                {booking.customer.firstName} {booking.customer.lastName}
              </dd>
              <dd className="mt-1 break-all text-xs text-[#7b898c]">
                {booking.customer.email}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#18323b] px-6 text-sm font-medium text-white transition-colors hover:bg-[#244b54]"
          >
            Return to home
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#dce5e2] px-6 text-sm font-medium text-[#40545b] transition-colors hover:bg-[#f5f8f6]"
          >
            View my bookings
          </Link>
        </div>
      </section>
    </main>
  );
}
