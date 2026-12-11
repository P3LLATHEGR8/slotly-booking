import type { Provider, Service, ServiceCategory } from "@/lib/booking-types";

export const services: Service[] = [
  {
    id: "massage-therapy",
    name: "Restorative massage",
    category: "Wellness",
    description:
      "A tailored full-body session to ease tension and help you reset.",
    durationMinutes: 60,
    price: 85,
    accent: "teal",
  },
  {
    id: "nutrition-session",
    name: "Nutrition session",
    category: "Wellness",
    description:
      "A thoughtful one-to-one conversation about everyday nourishment.",
    durationMinutes: 45,
    price: 65,
    accent: "sand",
  },
  {
    id: "skin-consultation",
    name: "Skin consultation",
    category: "Beauty",
    description:
      "A calm, personalized consultation for your skincare routine.",
    durationMinutes: 45,
    price: 60,
    accent: "lavender",
  },
  {
    id: "express-facial",
    name: "Express facial",
    category: "Beauty",
    description:
      "A refreshing, results-focused facial designed for a busy day.",
    durationMinutes: 30,
    price: 55,
    accent: "blue",
  },
  {
    id: "personal-styling",
    name: "Personal styling",
    category: "Style",
    description:
      "Build a more considered wardrobe with practical, personal guidance.",
    durationMinutes: 60,
    price: 75,
    accent: "sand",
  },
  {
    id: "career-coaching",
    name: "Career coaching",
    category: "Coaching",
    description:
      "Get focused support for your next professional step.",
    durationMinutes: 50,
    price: 90,
    accent: "teal",
  },
];

export const serviceCategories: ServiceCategory[] = [
  "Wellness",
  "Beauty",
  "Style",
  "Coaching",
];

export const providers: Provider[] = [
  {
    id: "maya-bennett",
    name: "Maya Bennett",
    title: "Licensed massage therapist",
    bio: "A restorative approach to bodywork, shaped around how you feel today.",
    initials: "MB",
    serviceIds: ["massage-therapy", "nutrition-session"],
    specialties: ["Restorative massage", "Everyday wellbeing"],
    sampleRating: 4.9,
    sampleReviewCount: 128,
    accent: "teal",
  },
  {
    id: "elena-rossi",
    name: "Elena Rossi",
    title: "Skin therapist",
    bio: "Thoughtful skin guidance and uncomplicated treatments for all routines.",
    initials: "ER",
    serviceIds: ["skin-consultation", "express-facial"],
    specialties: ["Skin consultations", "Express facials"],
    sampleRating: 4.8,
    sampleReviewCount: 96,
    accent: "lavender",
  },
  {
    id: "jordan-lee",
    name: "Jordan Lee",
    title: "Personal stylist & coach",
    bio: "Practical, encouraging sessions to help you feel clear about what is next.",
    initials: "JL",
    serviceIds: ["personal-styling", "career-coaching"],
    specialties: ["Personal styling", "Career clarity"],
    sampleRating: 5.0,
    sampleReviewCount: 74,
    accent: "blue",
  },
  {
    id: "amira-shah",
    name: "Amira Shah",
    title: "Wellness practitioner",
    bio: "Warm, grounded support for small changes that fit real life.",
    initials: "AS",
    serviceIds: ["massage-therapy", "nutrition-session"],
    specialties: ["Massage therapy", "Nutrition"],
    sampleRating: 4.9,
    sampleReviewCount: 112,
    accent: "sand",
  },
];

export function getServiceById(id: string) {
  return services.find((service) => service.id === id);
}

export function getProviderById(id: string) {
  return providers.find((provider) => provider.id === id);
}

export function getProvidersForService(serviceId: string) {
  return providers.filter((provider) => provider.serviceIds.includes(serviceId));
}
