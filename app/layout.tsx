import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { BookingProvider } from "@/components/booking-provider";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SLOTLY | Appointments, made simpler",
    template: "%s | SLOTLY",
  },
  description:
    "Discover thoughtful services, meet independent providers, and book a time that fits your day.",
  applicationName: "SLOTLY",
  openGraph: {
    type: "website",
    siteName: "SLOTLY",
    title: "SLOTLY | Appointments, made simpler",
    description:
      "A polished front-end appointment booking demonstration built around clear choices and easy scheduling.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <BookingProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </BookingProvider>
      </body>
    </html>
  );
}
