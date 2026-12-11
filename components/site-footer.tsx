import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#e1e7e4] bg-[#f0f3f1]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] lg:px-12 lg:py-16">
        <div>
          <Link href="/" className="flex w-fit items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#167f78] text-xs font-bold text-white">
              S
            </span>
            <span className="text-sm font-semibold tracking-[0.12em] text-[#18323b]">
              SLOTLY
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[#65777b]">
            A considered way to discover a service, find a provider, and book a
            time that works for you.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#18323b]">
            Explore
          </h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[#65777b]">
            <Link href="/#services" className="hover:text-[#167f78]">
              Services
            </Link>
            <Link href="/#providers" className="hover:text-[#167f78]">
              Providers
            </Link>
            <Link href="/dashboard" className="hover:text-[#167f78]">
              My bookings
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#18323b]">
            A note about this demo
          </h2>
          <p className="mt-4 text-sm leading-6 text-[#65777b]">
            Sample providers, ratings, prices, and appointment times are for
            demonstration only. Bookings stay in this browser.
          </p>
        </div>
      </div>
      <div className="border-t border-[#e1e7e4] px-5 py-5 text-center text-xs text-[#728185]">
        SLOTLY · Front-end booking demonstration
      </div>
    </footer>
  );
}
