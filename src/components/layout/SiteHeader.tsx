"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar, User } from "lucide-react";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/doctors", label: "Specialists" },
  { href: "/eye-anatomy", label: "3D Anatomy" },
  { href: "/vision-experience", label: "Simulator" },
  { href: "/facilities", label: "Pavilion" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Luminous Iris Aperture Brand Mark */}
        <Link
          href="/"
          className="group flex items-center gap-3.5 focus-visible:rounded"
          aria-label="Aurea Ocular Institute Home"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-indigo/40 bg-chamber shadow-[0_0_20px_rgba(0,229,255,0.22)] transition-transform duration-300 group-hover:scale-105">
            <span className="h-6 w-6 rounded-full border border-amber/70" />
            <span className="absolute h-2.5 w-2.5 rounded-full bg-indigo shadow-[0_0_10px_var(--accent-indigo)]" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-[0.14em] text-ink">
              AUREA OCULAR
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.28em] text-amber">
              Vision Science Institute
            </span>
          </div>
        </Link>

        {/* Floating Capsule Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-hairline bg-surface/70 px-2 py-1.5 backdrop-blur-md lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all ${
                  active
                    ? "bg-indigo text-ink-inverse font-semibold shadow-sm"
                    : "text-ink-secondary hover:bg-subtle hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/patient/login"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong bg-surface/60 px-4 py-2 text-xs font-medium text-ink transition-all hover:border-indigo hover:text-indigo"
          >
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Portal</span>
          </Link>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-2 text-xs font-semibold text-ink-inverse shadow-[0_0_24px_rgba(0,229,255,0.22)] transition-all hover:-translate-y-0.5 hover:bg-indigo-hover"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book Visit</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-full border border-hairline-strong bg-surface p-2.5 text-ink lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-hairline bg-surface/95 px-4 py-5 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-base font-medium text-ink hover:bg-subtle"
              >
                {item.label}
              </Link>
            ))}
            <hr className="my-2 border-hairline" />
            <Link
              href="/patient/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong bg-canvas px-4 py-2.5 text-sm font-medium text-ink"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span>Patient Portal</span>
            </Link>
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo px-4 py-2.5 text-sm font-semibold text-ink-inverse"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Consultation</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
