"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useBookings } from "@/components/booking-provider";
import {
  getProviderById,
  getProvidersForService,
  getServiceById,
  services,
} from "@/lib/booking-data";
import {
  formatPrice,
  formatTime,
  getAppointmentDates,
  getAvailableTimeSlots,
  isValidEmail,
} from "@/lib/booking-utils";
import type { CustomerDetails, Service } from "@/lib/booking-types";

type Step = 1 | 2 | 3;
type CustomerField = keyof CustomerDetails;
type FieldErrors = Partial<Record<CustomerField, string>> & {
  service?: string;
  provider?: string;
  date?: string;
  time?: string;
};

const initialCustomer: CustomerDetails = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

const steps = [
  { number: 1, label: "Service" },
  { number: 2, label: "Time" },
  { number: 3, label: "Your details" },
] as const;

function customerErrors(customer: CustomerDetails): FieldErrors {
  const errors: FieldErrors = {};
  if (!customer.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!customer.lastName.trim()) errors.lastName = "Enter your last name.";
  if (!customer.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!isValidEmail(customer.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!customer.phone.trim()) errors.phone = "Enter your phone number.";
  return errors;
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: {
  id: CustomerField;
  label: string;
  value: string;
  error?: string;
  onChange: (field: CustomerField, value: string) => void;
  type?: "text" | "email" | "tel";
  autoComplete: string;
}) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="text-sm font-medium text-[#354e55]"
      >
        {label} <span className="text-[#16847c]">*</span>
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-required="true"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(id, event.currentTarget.value)}
        className="mt-2 h-12 w-full rounded-xl border border-[#dce5e2] bg-white px-4 text-sm text-[#18323b] outline-none transition placeholder:text-[#a0abad] focus:border-[#167f78] focus:ring-2 focus:ring-[#167f78]/15"
      />
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-xs text-[#a1463b]">
          {error}
        </p>
      )}
    </div>
  );
}

function BookingSummary({
  service,
  providerName,
  dateLabel,
  time,
}: {
  service?: Service;
  providerName?: string;
  dateLabel?: string;
  time?: string;
}) {
  return (
    <aside className="self-start rounded-[24px] border border-[#e1e8e5] bg-white p-5 sm:p-6 lg:sticky lg:top-28">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16847c]">
        Appointment summary
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-[#18323b]">
        Your selection
      </h2>
      <div className="mt-5 divide-y divide-[#edf0ef] border-y border-[#edf0ef]">
        <div className="py-4">
          <p className="text-[11px] text-[#829093]">SERVICE</p>
          <p className="mt-1.5 text-sm font-medium text-[#29434b]">
            {service?.name ?? "Choose a service"}
          </p>
          {service && (
            <p className="mt-1 text-xs text-[#7b898c]">
              {service.durationMinutes} minutes
            </p>
          )}
        </div>
        <div className="py-4">
          <p className="text-[11px] text-[#829093]">PROVIDER</p>
          <p className="mt-1.5 text-sm font-medium text-[#29434b]">
            {providerName ?? "Choose a provider"}
          </p>
        </div>
        <div className="py-4">
          <p className="text-[11px] text-[#829093]">DATE &amp; TIME</p>
          <p className="mt-1.5 text-sm font-medium text-[#29434b]">
            {dateLabel ?? "Choose an available slot"}
          </p>
          {time && (
            <p className="mt-1 text-xs text-[#7b898c]">{formatTime(time)}</p>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 py-4">
        <span className="text-sm text-[#66777b]">Sample price</span>
        <span className="text-lg font-semibold text-[#18323b]">
          {service ? formatPrice(service.price) : "—"}
        </span>
      </div>
      <p className="rounded-xl bg-[#f4f7f5] p-3 text-xs leading-5 text-[#718185]">
        Sample booking only. No payment or external appointment is created.
      </p>
    </aside>
  );
}

export default function BookingExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialServiceId = searchParams.get("service") ?? "";
  const initialProviderId = searchParams.get("provider") ?? "";
  const { bookings, createBooking, isReady, storageNotice } = useBookings();
  const initialService = getServiceById(initialServiceId);
  const initialProvider = getProviderById(initialProviderId);
  const initialProviderAllowed =
    !initialService ||
    (initialProvider && initialProvider.serviceIds.includes(initialService.id));

  const [step, setStep] = useState<Step>(initialService ? 2 : 1);
  const [serviceId, setServiceId] = useState(initialService?.id ?? "");
  const [providerId, setProviderId] = useState(
    initialProviderAllowed ? initialProvider?.id ?? "" : ""
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [customer, setCustomer] = useState<CustomerDetails>(initialCustomer);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const service = getServiceById(serviceId);
  const provider = getProviderById(providerId);
  const serviceProviders = service ? getProvidersForService(service.id) : [];
  const dateOptions = isReady ? getAppointmentDates() : [];
  const selectedDate = dateOptions.find((option) => option.value === date);
  const availableTimes = useMemo(
    () =>
      provider && date
        ? getAvailableTimeSlots(provider.id, date, bookings)
        : [],
    [bookings, date, provider]
  );

  const selectService = (nextServiceId: string) => {
    setServiceId(nextServiceId);
    if (
      providerId &&
      !getProvidersForService(nextServiceId).some(
        (candidate) => candidate.id === providerId
      )
    ) {
      setProviderId("");
    }
    setDate("");
    setTime("");
    setErrors({});
  };

  const continueToTime = () => {
    if (!serviceId) {
      setErrors({ service: "Choose a service to continue." });
      return;
    }
    setErrors({});
    setStep(2);
  };

  const continueToDetails = () => {
    const nextErrors: FieldErrors = {};
    if (!providerId || !serviceProviders.some((item) => item.id === providerId)) {
      nextErrors.provider = "Choose a provider for this service.";
    }
    if (!date) nextErrors.date = "Choose an appointment date.";
    if (!time || !availableTimes.includes(time as (typeof availableTimes)[number])) {
      nextErrors.time = "Choose an available time.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setStep(3);
  };

  const updateCustomer = (field: CustomerField, value: string) => {
    setCustomer((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError("");
  };

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = customerErrors(customer);
    setErrors(nextErrors);
    setSubmitError("");

    if (Object.keys(nextErrors).length > 0) return;
    if (!service || !provider || !date || !time) {
      setSubmitError("Your selection is incomplete. Review the appointment details.");
      return;
    }

    setIsSubmitting(true);
    try {
      const booking = createBooking({
        serviceId: service.id,
        providerId: provider.id,
        date,
        time,
        customer,
      });
      router.push(
        `/booking/confirmation/${encodeURIComponent(booking.reference)}`
      );
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We couldn’t save this demo booking. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-[#f7f8f6]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="mb-9 max-w-2xl">
          <Link
            href="/#services"
            className="text-xs font-medium text-[#6d7f82] transition-colors hover:text-[#167f78]"
          >
            ← Explore services
          </Link>
          <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#16847c]">
            Your time, your way
          </p>
          <h1 className="mt-3 text-3xl font-medium tracking-[-0.05em] text-[#18323b] sm:text-4xl">
            Book an appointment
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#6a7a7e]">
            Choose a service and a time that works. This front-end demonstration
            stores sample bookings only in this browser.
          </p>
        </div>

        {storageNotice && (
          <p
            role="status"
            className="mb-6 rounded-xl border border-[#ead8b9] bg-[#fff8e9] px-4 py-3 text-sm text-[#795e34]"
          >
            {storageNotice}
          </p>
        )}

        <ol
          aria-label="Booking progress"
          className="mb-8 grid grid-cols-3 overflow-hidden rounded-2xl border border-[#e1e8e5] bg-white"
        >
          {steps.map((item) => {
            const complete = step > item.number;
            const current = step === item.number;
            return (
              <li
                key={item.number}
                aria-current={current ? "step" : undefined}
                className={`flex items-center gap-2 border-r border-[#edf0ef] px-3 py-4 last:border-r-0 sm:gap-3 sm:px-5 ${
                  current ? "bg-[#edf6f3]" : ""
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                    complete || current
                      ? "bg-[#167f78] text-white"
                      : "bg-[#eef2f0] text-[#7d8b8e]"
                  }`}
                >
                  {complete ? "✓" : item.number}
                </span>
                <span
                  className={`text-xs sm:text-sm ${
                    current
                      ? "font-semibold text-[#18323b]"
                      : "text-[#7c898c]"
                  }`}
                >
                  {item.label}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)] lg:gap-8">
          <section
            aria-labelledby="booking-step-heading"
            className="min-w-0 rounded-[24px] border border-[#e1e8e5] bg-white p-5 sm:p-8"
          >
            {!isReady ? (
              <div aria-live="polite" className="py-16 text-center text-sm text-[#718185]">
                Preparing available appointments…
              </div>
            ) : (
              <>
                {step === 1 && (
                  <>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16847c]">
                      Step 1 of 3
                    </p>
                    <h2
                      id="booking-step-heading"
                      className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-[#18323b]"
                    >
                      What would you like to book?
                    </h2>
                    <p className="mt-2 text-sm text-[#748387]">
                      Select a service to see providers and available times.
                    </p>
                    {errors.service && (
                      <p role="alert" className="mt-4 text-sm text-[#a1463b]">
                        {errors.service}
                      </p>
                    )}
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {services.map((item) => {
                        const selected = serviceId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => selectService(item.id)}
                            className={`rounded-2xl border p-4 text-left transition-colors ${
                              selected
                                ? "border-[#167f78] bg-[#f1f8f5] ring-2 ring-[#167f78]/10"
                                : "border-[#e5ebe8] hover:border-[#afc9c1]"
                            }`}
                          >
                            <span className="flex items-start justify-between gap-3">
                              <span>
                                <span className="block text-sm font-semibold text-[#29434b]">
                                  {item.name}
                                </span>
                                <span className="mt-1 block text-xs text-[#7b898c]">
                                  {item.category} · {item.durationMinutes} min
                                </span>
                              </span>
                              <span className="whitespace-nowrap text-sm font-semibold text-[#18323b]">
                                {formatPrice(item.price)}
                              </span>
                            </span>
                            <span className="mt-3 block text-xs leading-5 text-[#718185]">
                              {item.description}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-7 flex justify-end">
                      <button
                        type="button"
                        onClick={continueToTime}
                        className="min-h-12 rounded-full bg-[#18323b] px-6 text-sm font-medium text-white transition-colors hover:bg-[#244b54]"
                      >
                        Choose a provider
                      </button>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16847c]">
                      Step 2 of 3
                    </p>
                    <h2
                      id="booking-step-heading"
                      className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-[#18323b]"
                    >
                      Choose a provider and time.
                    </h2>
                    <p className="mt-2 text-sm text-[#748387]">
                      Available demo times are shown for the next two weeks.
                    </p>

                    <fieldset className="mt-6">
                      <legend className="text-sm font-medium text-[#354e55]">
                        Available providers
                      </legend>
                      {errors.provider && (
                        <p role="alert" className="mt-2 text-xs text-[#a1463b]">
                          {errors.provider}
                        </p>
                      )}
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {serviceProviders.map((item) => {
                          const selected = providerId === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                setProviderId(item.id);
                                setTime("");
                                setErrors((current) => ({
                                  ...current,
                                  provider: undefined,
                                  time: undefined,
                                }));
                              }}
                              className={`flex min-h-[84px] items-center gap-3 rounded-2xl border p-4 text-left transition-colors ${
                                selected
                                  ? "border-[#167f78] bg-[#f1f8f5] ring-2 ring-[#167f78]/10"
                                  : "border-[#e5ebe8] hover:border-[#afc9c1]"
                              }`}
                            >
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#e6f1ee] text-xs font-semibold text-[#167f78]">
                                {item.initials}
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-[#29434b]">
                                  {item.name}
                                </span>
                                <span className="mt-1 block text-xs text-[#7b898c]">
                                  {item.title}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="mt-7 grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="appointment-date"
                          className="text-sm font-medium text-[#354e55]"
                        >
                          Appointment date
                        </label>
                        <select
                          id="appointment-date"
                          value={date}
                          onChange={(event) => {
                            setDate(event.currentTarget.value);
                            setTime("");
                            setErrors((current) => ({
                              ...current,
                              date: undefined,
                              time: undefined,
                            }));
                          }}
                          aria-invalid={Boolean(errors.date)}
                          aria-describedby={errors.date ? "date-error" : undefined}
                          className="mt-2 h-12 w-full rounded-xl border border-[#dce5e2] bg-white px-3 text-sm text-[#29434b] focus:border-[#167f78]"
                        >
                          <option value="">Select a date</option>
                          {dateOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.fullLabel}
                            </option>
                          ))}
                        </select>
                        {errors.date && (
                          <p id="date-error" role="alert" className="mt-2 text-xs text-[#a1463b]">
                            {errors.date}
                          </p>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#354e55]">
                          Available time
                        </p>
                        <div
                          role="group"
                          aria-label="Available appointment times"
                          className="mt-2 grid grid-cols-2 gap-2"
                        >
                          {availableTimes.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              aria-pressed={time === slot}
                              disabled={!providerId || !date}
                              onClick={() => {
                                setTime(slot);
                                setErrors((current) => ({
                                  ...current,
                                  time: undefined,
                                }));
                              }}
                              className={`min-h-11 rounded-xl border px-3 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                                time === slot
                                  ? "border-[#167f78] bg-[#eaf5f1] text-[#126b65]"
                                  : "border-[#e1e8e5] text-[#53676c] hover:border-[#9fc4bb]"
                              }`}
                            >
                              {formatTime(slot)}
                            </button>
                          ))}
                        </div>
                        {providerId && date && availableTimes.length === 0 && (
                          <p className="mt-2 text-xs text-[#718185]">
                            No times remain for this date. Try another day.
                          </p>
                        )}
                        {errors.time && (
                          <p role="alert" className="mt-2 text-xs text-[#a1463b]">
                            {errors.time}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="min-h-12 rounded-full border border-[#dce5e2] px-6 text-sm font-medium text-[#40545b] transition-colors hover:bg-[#f5f8f6]"
                      >
                        Back to service
                      </button>
                      <button
                        type="button"
                        onClick={continueToDetails}
                        className="min-h-12 rounded-full bg-[#18323b] px-6 text-sm font-medium text-white transition-colors hover:bg-[#244b54]"
                      >
                        Continue to details
                      </button>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <form noValidate onSubmit={submitBooking}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16847c]">
                      Step 3 of 3
                    </p>
                    <h2
                      id="booking-step-heading"
                      className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-[#18323b]"
                    >
                      Where should we send your details?
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#748387]">
                      Your information is saved only with this demo booking in
                      this browser. It is not sent to a service.
                    </p>

                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      <Field
                        id="firstName"
                        label="First name"
                        value={customer.firstName}
                        error={errors.firstName}
                        onChange={updateCustomer}
                        autoComplete="given-name"
                      />
                      <Field
                        id="lastName"
                        label="Last name"
                        value={customer.lastName}
                        error={errors.lastName}
                        onChange={updateCustomer}
                        autoComplete="family-name"
                      />
                      <Field
                        id="email"
                        label="Email address"
                        value={customer.email}
                        error={errors.email}
                        onChange={updateCustomer}
                        type="email"
                        autoComplete="email"
                      />
                      <Field
                        id="phone"
                        label="Phone number"
                        value={customer.phone}
                        error={errors.phone}
                        onChange={updateCustomer}
                        type="tel"
                        autoComplete="tel"
                      />
                    </div>
                    {submitError && (
                      <p
                        role="alert"
                        className="mt-5 rounded-xl bg-[#fff1ee] px-4 py-3 text-sm text-[#a1463b]"
                      >
                        {submitError}
                      </p>
                    )}
                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="min-h-12 rounded-full border border-[#dce5e2] px-6 text-sm font-medium text-[#40545b] transition-colors hover:bg-[#f5f8f6]"
                      >
                        Back to appointment
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="min-h-12 rounded-full bg-[#167f78] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#126b65] disabled:cursor-wait disabled:opacity-70"
                      >
                        {isSubmitting
                          ? "Saving demo booking…"
                          : "Confirm demo booking"}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </section>

          <BookingSummary
            service={service}
            providerName={provider?.name}
            dateLabel={selectedDate?.fullLabel}
            time={time}
          />
        </div>

        <p className="mt-6 text-center text-xs text-[#7b898c]">
          Available times are illustrative sample data and are not connected to
          a live calendar.
        </p>
      </div>
    </main>
  );
}
