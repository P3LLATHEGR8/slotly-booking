import type { Metadata } from "next";
import DashboardExperience from "./dashboard-experience";

export const metadata: Metadata = {
  title: "My bookings",
  description:
    "Review and manage SLOTLY demonstration appointments saved in this browser.",
};

export default function DashboardPage() {
  return <DashboardExperience />;
}
