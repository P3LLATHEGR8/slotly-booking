"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  getProviderById,
  getServiceById,
} from "@/lib/booking-data";
import {
  APPOINTMENT_TIMES,
  getAppointmentDates,
  getAvailableTimeSlots,
  isSavedBooking,
  isValidDate,
  isValidEmail,
} from "@/lib/booking-utils";
import type { Booking, NewBooking } from "@/lib/booking-types";

const STORAGE_KEY = "slotly-demo-bookings";

type BookingContextValue = {
  bookings: Booking[];
  isReady: boolean;
  storageNotice: string | null;
  createBooking: (details: NewBooking) => Booking;
  cancelBooking: (reference: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

function restoreBookings() {
  try {
    const serialized = window.localStorage.getItem(STORAGE_KEY);
    if (!serialized) return { bookings: [] as Booking[], notice: null };

    const parsed: unknown = JSON.parse(serialized);
    if (!Array.isArray(parsed)) {
      return {
        bookings: [] as Booking[],
        notice:
          "Saved demo bookings could not be verified and were not restored.",
      };
    }

    const bookings = parsed.filter(isSavedBooking);
    const notice =
      bookings.length !== parsed.length
        ? "Some invalid saved demo bookings were skipped."
        : null;

    if (notice) {
      console.warn(notice);
    }

    return { bookings, notice };
  } catch (error) {
    console.error("Unable to restore SLOTLY demo bookings.", error);
    return {
      bookings: [] as Booking[],
      notice:
        "Browser storage is unavailable or the saved bookings are unreadable.",
    };
  }
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [storageNotice, setStorageNotice] = useState<string | null>(null);

  useEffect(() => {
    const restored = restoreBookings();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBookings(restored.bookings);
    setStorageNotice(restored.notice);
    setIsReady(true);
  }, []);

  const persist = (nextBookings: Booking[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBookings));
    } catch (error) {
      console.error("Unable to save SLOTLY demo bookings.", error);
      setStorageNotice(
        "This booking could not be saved. Check browser storage and try again."
      );
      throw new Error(
        "We couldn’t save this demo booking in this browser. Please try again."
      );
    }

    setBookings(nextBookings);
    setStorageNotice(null);
  };

  const createBooking = (details: NewBooking) => {
    if (!isReady) {
      throw new Error("Bookings are still loading. Please try again shortly.");
    }

    const service = getServiceById(details.serviceId);
    const provider = getProviderById(details.providerId);
    if (!service || !provider?.serviceIds.includes(service.id)) {
      throw new Error("Choose a provider who offers the selected service.");
    }
    if (!isValidDate(details.date) || !getAppointmentDates().some(
      (option) => option.value === details.date
    )) {
      throw new Error("Choose an available appointment date.");
    }
    if (
      !APPOINTMENT_TIMES.includes(
        details.time as (typeof APPOINTMENT_TIMES)[number]
      ) ||
      !getAvailableTimeSlots(
        provider.id,
        details.date,
        bookings
      ).includes(details.time as (typeof APPOINTMENT_TIMES)[number])
    ) {
      throw new Error("That time is no longer available. Choose another slot.");
    }

    const customer = {
      firstName: details.customer.firstName.trim(),
      lastName: details.customer.lastName.trim(),
      email: details.customer.email.trim(),
      phone: details.customer.phone.trim(),
    };
    if (
      !customer.firstName ||
      !customer.lastName ||
      !isValidEmail(customer.email) ||
      !customer.phone
    ) {
      throw new Error("Enter valid customer details before confirming.");
    }

    let reference = "";
    do {
      const randomBytes = new Uint8Array(4);
      window.crypto.getRandomValues(randomBytes);
      reference = `SL-${Array.from(randomBytes, (byte) =>
        byte.toString(16).padStart(2, "0")
      )
        .join("")
        .toUpperCase()}`;
    } while (bookings.some((booking) => booking.reference === reference));

    const booking: Booking = {
      ...details,
      customer,
      reference,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };
    persist([booking, ...bookings]);
    return booking;
  };

  const cancelBooking = (reference: string) => {
    const booking = bookings.find((item) => item.reference === reference);
    if (!booking || booking.status !== "confirmed") return;

    persist(
      bookings.map((item) =>
        item.reference === reference ? { ...item, status: "cancelled" } : item
      )
    );
  };

  return (
    <BookingContext.Provider
      value={{ bookings, isReady, storageNotice, createBooking, cancelBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBookings must be used within BookingProvider");
  }
  return context;
}
