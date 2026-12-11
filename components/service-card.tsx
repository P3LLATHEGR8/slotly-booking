import Link from "next/link";
import type { Service } from "@/lib/booking-types";
import { formatPrice } from "@/lib/booking-utils";

const accentStyles = {
  teal: "bg-[#e2f1ee] text-[#167f78]",
  blue: "bg-[#e7edf5] text-[#587693]",
  sand: "bg-[#f3ede3] text-[#96774d]",
  lavender: "bg-[#eeeaf4] text-[#8273a0]",
};

const categoryMark: Record<Service["category"], string> = {
  Wellness: "W",
  Beauty: "B",
  Style: "S",
  Coaching: "C",
};

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col rounded-[22px] border border-[#e4eae7] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c5d9d4] hover:shadow-[0_18px_42px_rgba(27,55,59,0.08)] sm:p-6">
      <div className="flex items-start justify-between">
        <span
          aria-hidden="true"
          className={`flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-semibold ${accentStyles[service.accent]}`}
        >
          {categoryMark[service.category]}
        </span>
        <span className="rounded-full bg-[#f2f5f3] px-3 py-1.5 text-[11px] font-medium text-[#68797d]">
          {service.category}
        </span>
      </div>

      <div className="mt-6 flex-1">
        <h3 className="text-lg font-semibold tracking-[-0.03em] text-[#18323b]">
          {service.name}
        </h3>
        <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#6a7a7e]">
          {service.description}
        </p>
      </div>

      <div className="mt-6 flex items-end justify-between border-t border-[#edf0ef] pt-5">
        <div>
          <p className="text-xs text-[#7b898c]">
            {service.durationMinutes} minutes
          </p>
          <p className="mt-1 text-lg font-semibold text-[#18323b]">
            {formatPrice(service.price)}
          </p>
        </div>
        <Link
          href={`/booking?service=${encodeURIComponent(service.id)}`}
          aria-label={`Book ${service.name}`}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dce5e2] text-[#167f78] transition-colors hover:border-[#167f78] hover:bg-[#167f78] hover:text-white"
        >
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
      </div>
    </article>
  );
}
