import { getProviderById, getServiceById } from "@/lib/booking-data";
import type { AppointmentDate, Booking } from "@/lib/booking-types";

export const APPOINTMENT_TIMES = [
  "09:00",
  "10:30",
  "13:00",
  "14:30",
  "16:00",
] as const;

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REFERENCE_PATTERN = /^SL-[A-F0-9]{8}$/;

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour = hours % 12 || 12;
  return `${hour}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

export function formatAppointmentDate(value: string) {
  const date = new Date(`${value}T12:00:00`);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function getAppointmentDates(days = 14): AppointmentDate[] {
  const today = new Date();
  const dates: AppointmentDate[] = [];

  for (let offset = 1; offset <= days; offset += 1) {
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + offset
    );
    const value = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    dates.push({
      value,
      weekday: new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(
        date
      ),
      label: new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
      }).format(date),
      fullLabel: new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(date),
    });
  }

  return dates;
}

export function getAvailableTimeSlots(
  providerId: string,
  date: string,
  bookings: Booking[]
) {
  const reservedTimes = new Set(
    bookings
      .filter(
        (booking) =>
          booking.status === "confirmed" &&
          booking.providerId === providerId &&
          booking.date === date
      )
      .map((booking) => booking.time)
  );

  return APPOINTMENT_TIMES.filter((time) => !reservedTimes.has(time));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isSavedBooking(value: unknown): value is Booking {
  if (!isRecord(value)) return false;

  const service =
    typeof value.serviceId === "string"
      ? getServiceById(value.serviceId)
      : undefined;
  const provider =
    typeof value.providerId === "string"
      ? getProviderById(value.providerId)
      : undefined;
  const customer = value.customer;

  return Boolean(
    typeof value.reference === "string" &&
      REFERENCE_PATTERN.test(value.reference) &&
      service &&
      provider?.serviceIds.includes(service.id) &&
      typeof value.date === "string" &&
      DATE_PATTERN.test(value.date) &&
      APPOINTMENT_TIMES.includes(
        value.time as (typeof APPOINTMENT_TIMES)[number]
      ) &&
      isRecord(customer) &&
      typeof customer.firstName === "string" &&
      customer.firstName.trim() &&
      typeof customer.lastName === "string" &&
      customer.lastName.trim() &&
      typeof customer.email === "string" &&
      EMAIL_PATTERN.test(customer.email) &&
      typeof customer.phone === "string" &&
      customer.phone.trim() &&
      (value.status === "confirmed" || value.status === "cancelled") &&
      typeof value.createdAt === "string" &&
      Number.isFinite(Date.parse(value.createdAt))
  );
}

export function isValidEmail(email: string) {
  return EMAIL_PATTERN.test(email.trim());
}

export function isValidDate(value: string) {
  return DATE_PATTERN.test(value);
}
