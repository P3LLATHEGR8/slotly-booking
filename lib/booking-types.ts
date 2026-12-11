export type ServiceCategory = "Wellness" | "Beauty" | "Style" | "Coaching";

export type Service = {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  durationMinutes: number;
  price: number;
  accent: "teal" | "blue" | "sand" | "lavender";
};

export type Provider = {
  id: string;
  name: string;
  title: string;
  bio: string;
  initials: string;
  serviceIds: string[];
  specialties: string[];
  sampleRating: number;
  sampleReviewCount: number;
  accent: "teal" | "blue" | "sand" | "lavender";
};

export type CustomerDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type BookingStatus = "confirmed" | "cancelled";

export type Booking = {
  reference: string;
  serviceId: string;
  providerId: string;
  date: string;
  time: string;
  customer: CustomerDetails;
  status: BookingStatus;
  createdAt: string;
};

export type NewBooking = Omit<Booking, "reference" | "status" | "createdAt">;

export type AppointmentDate = {
  value: string;
  weekday: string;
  label: string;
  fullLabel: string;
};
