import type { Metadata } from "next";
import Link from "next/link";
import ProviderCard from "@/components/provider-card";
import ServicesExplorer from "@/components/services-explorer";
import { providers } from "@/lib/booking-data";

export const metadata: Metadata = {
  title: "Appointments, made simpler",
  description:
    "Discover thoughtful services, meet independent providers, and book a time that fits your day with SLOTLY.",
};

const steps = [
  {
    number: "01",
    title: "Choose your service",
    description:
      "Explore a considered selection of wellness, beauty, style, and coaching sessions.",
  },
  {
    number: "02",
    title: "Find your person and time",
    description:
      "Compare provider profiles, then choose from the demonstration slots available.",
  },
  {
    number: "03",
    title: "You’re all set",
    description:
      "Review your details and save a demo appointment to this browser.",
  },
];

export default function Home() {
  return (
    <main>
      <section
        id="home"
        className="relative isolate overflow-hidden border-b border-[#e7ece9]"
      >
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-32 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,#dcefeb_0%,#edf5f2_45%,transparent_72%)] sm:-right-20"
        />
        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#dce8e4] bg-white/75 px-3.5 py-2 text-[11px] font-medium tracking-[0.04em] text-[#55716f]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#41a89d]" />
              A calmer way to make time for you
            </p>
            <h1 className="mt-7 max-w-[680px] text-[clamp(3.2rem,7vw,5.75rem)] font-medium leading-[0.99] tracking-[-0.065em] text-[#18323b]">
              Good things
              <br />
              start with
              <span className="block text-[#16847c]">a little time.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-[#65777b] sm:text-lg sm:leading-8">
              Find a service that fits, meet a provider you connect with, and
              book your next appointment without the back and forth.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/booking"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#18323b] px-7 text-sm font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#244b54]"
              >
                Find an appointment
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-4 w-4"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link
                href="#services"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#d8e2de] bg-white/70 px-7 text-sm font-medium text-[#344d55] transition-colors hover:border-[#a9c7bf] hover:bg-white"
              >
                Explore services
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-[#718286]">
              <span className="inline-flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 text-[#16847c]"
                >
                  <path
                    d="m5 10 3.2 3.2L15.5 6"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Clear, upfront sample pricing
              </span>
              <span className="inline-flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 text-[#16847c]"
                >
                  <path
                    d="m5 10 3.2 3.2L15.5 6"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                No account needed for this demo
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:ml-auto">
            <div className="absolute -left-5 top-16 h-24 w-24 rounded-[30px] bg-[#e4f0ed] sm:-left-8 sm:h-32 sm:w-32" />
            <div className="absolute -right-4 bottom-14 h-28 w-28 rounded-full border border-[#c9dfd9] sm:-right-8 sm:h-36 sm:w-36" />
            <div className="relative overflow-hidden rounded-[30px] border border-white/80 bg-gradient-to-br from-[#eef5f2] via-white to-[#e9f1ee] p-5 shadow-[0_30px_90px_rgba(28,66,68,0.12)] sm:rounded-[36px] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.12em] text-[#37545a]">
                  YOUR NEXT MOMENT
                </span>
                <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-[#6e8586]">
                  SLOTLY DEMO
                </span>
              </div>
              <div className="mt-7 rounded-[24px] bg-white p-5 shadow-[0_12px_30px_rgba(32,66,67,0.06)] sm:p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e2f1ee] text-[#167f78]">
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
                  </div>
                  <div>
                    <p className="text-xs text-[#819093]">A few simple steps</p>
                    <p className="mt-1 font-semibold text-[#18323b]">
                      Make space in your day
                    </p>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  {[
                    ["01", "Choose a service", "Find what feels right"],
                    ["02", "Pick your provider", "Meet your match"],
                    ["03", "Select a time", "Make it yours"],
                  ].map(([number, title, caption]) => (
                    <div
                      key={number}
                      className="flex items-center gap-3 rounded-2xl bg-[#f8faf9] p-3.5"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[11px] font-semibold text-[#16847c] shadow-sm">
                        {number}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#29434b]">
                          {title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#8a989a]">
                          {caption}
                        </p>
                      </div>
                      <span className="ml-auto h-2 w-2 rounded-full bg-[#9fcec4]" />
                    </div>
                  ))}
                </div>
                <Link
                  href="/booking"
                  className="mt-5 flex min-h-12 items-center justify-center rounded-xl bg-[#167f78] text-sm font-medium text-white transition-colors hover:bg-[#126b65]"
                >
                  Start booking
                </Link>
              </div>
              <p className="px-1 pt-4 text-center text-[10px] text-[#829195]">
                Example of the SLOTLY booking flow
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#16847c]">
                A good place to begin
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.045em] text-[#18323b] sm:text-4xl">
                Find the right kind of time.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#6a7a7e]">
                Explore sample services, compare the details, and choose a
                session that suits you.
              </p>
            </div>
            <p className="text-xs text-[#7d8b8e]">
              All services and prices are sample data.
            </p>
          </div>
          <ServicesExplorer />
        </div>
      </section>

      <section
        id="providers"
        className="scroll-mt-24 border-y border-[#e6ebe8] bg-[#f0f4f1] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#16847c]">
                Thoughtful people, considered care
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.045em] text-[#18323b] sm:text-4xl">
                Meet your providers.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#6a7a7e]">
                Browse provider profiles and the sample services they offer.
              </p>
            </div>
            <p className="text-xs text-[#7d8b8e]">
              Ratings and reviews are clearly labeled sample data.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {providers.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#16847c]">
              Easy from the first click
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.045em] text-[#18323b] sm:text-4xl">
              A little less back and forth.
            </h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-[24px] border border-[#e5ebe8] bg-white p-6 sm:p-8"
              >
                <p className="text-sm font-semibold tracking-[0.08em] text-[#16847c]">
                  {step.number}
                </p>
                <h3 className="mt-6 text-lg font-semibold text-[#18323b]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#6a7a7e]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-[28px] bg-[#18323b] px-6 py-10 text-white sm:px-10 sm:py-12 md:flex-row md:items-center lg:px-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9bd2c8]">
              Your next step
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
              Make a little room for something good.
            </h2>
            <p className="mt-3 text-sm text-white/70">
              Explore the sample booking flow—no real appointment is created.
            </p>
          </div>
          <Link
            href="/booking"
            className="inline-flex min-h-13 shrink-0 items-center justify-center rounded-full bg-[#9bd2c8] px-6 text-sm font-semibold text-[#18323b] transition-colors hover:bg-white"
          >
            Book a sample appointment
          </Link>
        </div>
      </section>
    </main>
  );
}
