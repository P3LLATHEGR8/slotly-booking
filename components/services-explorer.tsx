"use client";

import { useMemo, useState } from "react";
import { serviceCategories, services } from "@/lib/booking-data";
import ServiceCard from "@/components/service-card";

const categories = ["All", ...serviceCategories] as const;
type ActiveCategory = (typeof categories)[number];

export default function ServicesExplorer() {
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>("All");
  const [query, setQuery] = useState("");

  const visibleServices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory =
        activeCategory === "All" || service.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        [service.name, service.category, service.description].some((value) =>
          value.toLowerCase().includes(normalizedQuery)
        );
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const clearFilters = () => {
    setActiveCategory("All");
    setQuery("");
  };

  return (
    <div>
      <div className="mb-8 grid gap-6 rounded-[24px] border border-[#e5ebe8] bg-white p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <label
            htmlFor="service-search"
            className="text-xs font-medium text-[#40545b]"
          >
            Find a service
          </label>
          <div className="mt-2 flex h-12 items-center gap-3 rounded-xl border border-[#dfe7e4] bg-[#fbfcfb] px-4 focus-within:border-[#167f78] focus-within:ring-2 focus-within:ring-[#167f78]/15">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-4 w-4 shrink-0 text-[#829195]"
            >
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              id="service-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder="Try massage, beauty, coaching…"
              className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#18323b] placeholder:text-[#94a0a2] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear service search"
                className="text-xs font-medium text-[#167f78]"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter services by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`min-h-10 rounded-full px-4 text-xs font-medium transition-colors ${
                activeCategory === category
                  ? "bg-[#18323b] text-white"
                  : "bg-[#f1f5f3] text-[#607277] hover:bg-[#e5eeeb]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5 flex min-h-6 items-center justify-between gap-4">
        <p aria-live="polite" className="text-xs text-[#748387]">
          {visibleServices.length}{" "}
          {visibleServices.length === 1 ? "service" : "services"}
        </p>
        {(query || activeCategory !== "All") && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-medium text-[#167f78] underline decoration-[#9cc9c1] underline-offset-4"
          >
            Clear filters
          </button>
        )}
      </div>

      {visibleServices.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <div
          role="status"
          className="rounded-[24px] border border-dashed border-[#cbd8d4] bg-white/70 px-6 py-14 text-center"
        >
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e8f2ef] text-[#167f78]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-5 w-5"
            >
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" />
            </svg>
          </span>
          <h3 className="mt-4 font-semibold text-[#18323b]">
            No services match that search
          </h3>
          <p className="mt-2 text-sm text-[#748387]">
            Try a different phrase or reset your filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-full bg-[#18323b] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#244b54]"
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
