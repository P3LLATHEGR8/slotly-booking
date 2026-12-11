import Link from "next/link";
import type { Provider } from "@/lib/booking-types";

const accentStyles = {
  teal: "from-[#d9efea] to-[#f0f7f4] text-[#167f78]",
  blue: "from-[#dfe9f3] to-[#f3f6f9] text-[#587693]",
  sand: "from-[#eee3d2] to-[#faf6ef] text-[#96774d]",
  lavender: "from-[#e8e1f0] to-[#f7f4fa] text-[#8273a0]",
};

export default function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <article className="rounded-[22px] border border-[#e4eae7] bg-white p-5 sm:p-6">
      <div className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-gradient-to-br text-lg font-semibold ${accentStyles[provider.accent]}`}
        >
          {provider.initials}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold tracking-[-0.02em] text-[#18323b]">
            {provider.name}
          </h3>
          <p className="mt-1 text-xs leading-5 text-[#6a7a7e]">
            {provider.title}
          </p>
        </div>
      </div>

      <p className="mt-5 min-h-[48px] text-sm leading-6 text-[#6a7a7e]">
        {provider.bio}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {provider.specialties.map((specialty) => (
          <span
            key={specialty}
            className="rounded-full bg-[#f2f5f3] px-3 py-1.5 text-[11px] text-[#607277]"
          >
            {specialty}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#edf0ef] pt-5">
        <div>
          <p
            aria-label={`Sample rating ${provider.sampleRating.toFixed(1)} out of 5`}
            className="text-sm font-semibold text-[#18323b]"
          >
            <span aria-hidden="true" className="mr-1 text-[#c08b3d]">
              ★
            </span>
            {provider.sampleRating.toFixed(1)}
          </p>
          <p className="mt-1 text-[10px] text-[#7b898c]">
            Sample rating · {provider.sampleReviewCount} sample reviews
          </p>
        </div>
        <Link
          href={`/booking?provider=${encodeURIComponent(provider.id)}`}
          className="shrink-0 rounded-full border border-[#dce5e2] px-4 py-2.5 text-xs font-medium text-[#167f78] transition-colors hover:border-[#167f78] hover:bg-[#167f78] hover:text-white"
        >
          View availability
        </Link>
      </div>
    </article>
  );
}
