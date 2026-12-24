"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Globe, Search, Sparkles } from "lucide-react";
import { SPECIALISTS } from "@/lib/clinical-data";

const SPECIALTY_FILTERS = [
  "All",
  "LASIK & SMILE",
  "Cataract Care",
  "Retina Care",
  "Glaucoma",
  "Pediatric Eye Care",
  "Dry Eye Treatment",
];

export function DoctorDirectoryClient() {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [language, setLanguage] = useState("All");

  const filtered = useMemo(() => {
    return SPECIALISTS.filter((doc) => {
      const matchesQuery =
        !query.trim() ||
        doc.name.toLowerCase().includes(query.toLowerCase()) ||
        doc.title.toLowerCase().includes(query.toLowerCase()) ||
        doc.subSpecialties.some((s) =>
          s.toLowerCase().includes(query.toLowerCase())
        );
      const matchesSpecialty =
        specialty === "All" || doc.subSpecialties.includes(specialty);
      const matchesLanguage =
        language === "All" || doc.languages.includes(language);
      return matchesQuery && matchesSpecialty && matchesLanguage;
    });
  }, [query, specialty, language]);

  return (
    <div className="space-y-10">
      {/* Modern Glassmorphic Search & Filter Bar */}
      <div className="glass-card rounded-3xl border border-hairline-strong p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search specialists by name or sub-specialty..."
              aria-label="Search doctors"
              className="h-12 w-full rounded-full border border-hairline bg-canvas/80 pl-11 pr-4 text-sm text-ink placeholder:text-ink-muted"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              aria-label="Filter by specialty"
              className="h-12 w-full rounded-full border border-hairline bg-canvas/80 px-4 text-sm text-ink"
            >
              {SPECIALTY_FILTERS.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All Specialties" : s}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Filter by language"
              className="h-12 w-full rounded-full border border-hairline bg-canvas/80 px-4 text-sm text-ink"
            >
              <option value="All">All Languages</option>
              <option value="English">English</option>
              <option value="German">German</option>
              <option value="French">French</option>
              <option value="Japanese">Japanese</option>
              <option value="Spanish">Spanish</option>
            </select>
          </div>
        </div>
      </div>

      {/* Editorial Asymmetric Specialist Showcase */}
      {filtered.length === 0 ? (
        <div className="glass-card rounded-3xl border border-hairline p-14 text-center">
          <p className="font-serif text-3xl text-ink">
            No specialists match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSpecialty("All");
              setLanguage("All");
            }}
            className="mt-5 rounded-full bg-indigo px-6 py-2.5 text-sm font-semibold text-ink-inverse"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {filtered.map((doc, idx) => (
            <article
              key={doc.slug}
              className={`group relative overflow-hidden rounded-3xl border border-hairline bg-[#070D1D] text-[#F8FAFC] shadow-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-[#00E5FF]/60 ${
                idx % 2 === 1 ? "md:translate-y-6" : ""
              }`}
            >
              {/* Large Full-Bleed Editorial Portrait */}
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                {doc.photoUrl ? (
                  <img
                    src={doc.photoUrl}
                    alt={doc.name}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${doc.accentHue}`}
                  >
                    <span className="font-serif text-8xl font-light text-white/20">
                      {doc.initials}
                    </span>
                  </div>
                )}

                {/* Cinematic Bottom Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#03060C] via-[#03060C]/45 to-transparent" />

                {/* Floating Top Badges */}
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-[#03060C]/70 px-3.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#E2C799] backdrop-blur-md">
                    {doc.yearsExp} Yrs Exp
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5FF]/35 bg-[#03060C]/75 px-3.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#00E5FF] backdrop-blur-md">
                    <Sparkles className="h-3 w-3" />
                    {doc.nextAvailable}
                  </span>
                </div>

                {/* Editorial Overlay Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#00E5FF]">
                    {doc.title}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-medium text-white sm:text-4xl">
                    <Link href={`/doctors/${doc.slug}`} className="hover:text-[#7DD3FC]">
                      {doc.name}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-[#CBD5E1]">
                    {doc.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {doc.subSpecialties.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-white/15 bg-white/10 px-3 py-0.5 font-mono text-[10px] text-[#F8FAFC] backdrop-blur-sm"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                      <Globe className="h-3.5 w-3.5 text-[#E2C799]" />
                      {doc.languages.join(" · ")}
                    </span>
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/doctors/${doc.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#7DD3FC] hover:text-white"
                      >
                        Profile <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/book?doctor=${doc.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#00E5FF] px-4 py-2 text-xs font-bold text-[#03060C] shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-transform hover:scale-105"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        Book Visit
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
