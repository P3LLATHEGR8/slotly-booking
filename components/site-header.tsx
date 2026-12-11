"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navigation = [
  { label: "Services", href: "/#services" },
  { label: "Providers", href: "/#providers" },
  { label: "How it works", href: "/#how-it-works" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4e9e7] bg-[#f8f9f7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label="SLOTLY home"
          onClick={closeMenu}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#167f78] text-sm font-bold text-white">
            S
          </span>
          <span className="text-[17px] font-semibold tracking-[0.12em] text-[#18323b]">
            SLOTLY
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 text-sm text-[#52646a] md:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-[#167f78]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/dashboard"
            className="transition-colors hover:text-[#167f78]"
          >
            My bookings
          </Link>
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/booking"
            className="rounded-full bg-[#18323b] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#244b54]"
          >
            Book an appointment
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#dfe6e3] text-[#18323b] md:hidden"
        >
          {menuOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-5 w-5"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-5 w-5"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        hidden={!menuOpen}
        className="border-t border-[#e4e9e7] bg-[#f8f9f7] px-5 py-5 md:hidden"
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-w-7xl flex-col gap-1"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className="rounded-xl px-3 py-3 text-sm text-[#40545b] transition-colors hover:bg-white hover:text-[#167f78]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/dashboard"
            onClick={closeMenu}
            className="rounded-xl px-3 py-3 text-sm text-[#40545b] transition-colors hover:bg-white hover:text-[#167f78]"
          >
            My bookings
          </Link>
          <Link
            href="/booking"
            onClick={closeMenu}
            className="mt-2 flex min-h-12 items-center justify-center rounded-full bg-[#18323b] px-5 text-sm font-medium text-white"
          >
            Book an appointment
          </Link>
        </nav>
      </div>
    </header>
  );
}
