"use client";

import React from "react";
import Link from "next/link";
import {
  Contrast,
  Eye,
  Moon,
  PauseCircle,
  PhoneCall,
  PlayCircle,
  Sun,
} from "lucide-react";
import {
  useVisionComfort,
  type SiteTheme,
  type TextScale,
} from "./VisionComfortProvider";

const SCALES: { value: TextScale; label: string; aria: string }[] = [
  { value: 100, label: "A", aria: "Standard text size" },
  { value: 115, label: "A+", aria: "Large text size" },
  { value: 130, label: "A++", aria: "Extra large text size" },
];

const THEMES: {
  id: SiteTheme;
  label: string;
  dot: string;
  isDark: boolean;
}[] = [
  { id: "alabaster", label: "Alabaster", dot: "#F7F6F2", isDark: false },
  { id: "emerald", label: "Emerald", dot: "#0F4C45", isDark: false },
  { id: "obsidian", label: "Obsidian", dot: "#0B0E14", isDark: true },
  { id: "midnight", label: "Midnight", dot: "#22D3EE", isDark: true },
];

export function VisionComfortToolbar() {
  const {
    theme,
    textScale,
    highContrast,
    reducedMotion,
    setTheme,
    setTextScale,
    toggleHighContrast,
    toggleReducedMotion,
  } = useVisionComfort();

  return (
    <div
      role="region"
      aria-label="Theme & Vision Comfort Controls"
      className="w-full border-b border-hairline bg-subtle/90 text-ink text-xs backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
        {/* Left: Theme Palette + Ophthalmic Accessibility */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
            <Eye className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
            <span className="hidden md:inline">Display</span>
          </span>

          {/* Dark / Light Color Theme Switcher */}
          <div
            className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface p-0.5"
            role="group"
            aria-label="Website color theme"
          >
            {THEMES.map((t) => {
              const active = theme === t.id && !highContrast;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  aria-pressed={active}
                  title={`${t.label} (${t.isDark ? "Dark" : "Light"})`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-all ${
                    active
                      ? "bg-indigo text-ink-inverse shadow-sm"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: t.dot }}
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">{t.label}</span>
                  {t.isDark ? (
                    <Moon className="h-2.5 w-2.5 opacity-70 sm:hidden" />
                  ) : (
                    <Sun className="h-2.5 w-2.5 opacity-70 sm:hidden" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Font Scale */}
          <div
            className="inline-flex items-center rounded-full border border-hairline bg-surface p-0.5"
            role="group"
            aria-label="Text size"
          >
            {SCALES.map((s) => {
              const active = textScale === s.value;
              return (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setTextScale(s.value)}
                  aria-label={s.aria}
                  aria-pressed={active}
                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? "bg-indigo text-ink-inverse"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* High Contrast */}
          <button
            type="button"
            onClick={toggleHighContrast}
            aria-pressed={highContrast}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              highContrast
                ? "border-indigo bg-indigo text-ink-inverse"
                : "border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink"
            }`}
          >
            <Contrast className="h-3 w-3" aria-hidden="true" />
            <span className="hidden sm:inline">AAA</span>
          </button>

          {/* Motion Toggle */}
          <button
            type="button"
            onClick={toggleReducedMotion}
            aria-pressed={reducedMotion}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              reducedMotion
                ? "border-indigo bg-indigo text-ink-inverse"
                : "border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink"
            }`}
          >
            {reducedMotion ? (
              <PlayCircle className="h-3 w-3" aria-hidden="true" />
            ) : (
              <PauseCircle className="h-3 w-3" aria-hidden="true" />
            )}
            <span className="hidden md:inline">
              {reducedMotion ? "Motion Off" : "Motion"}
            </span>
          </button>
        </div>

        {/* Right: Urgent Triage */}
        <Link
          href="/concierge?urgent=true"
          className="inline-flex items-center gap-1.5 font-medium text-crimson hover:underline"
        >
          <PhoneCall className="h-3 w-3" aria-hidden="true" />
          <span className="hidden sm:inline">Sudden Vision Changes?</span>
          <span>Urgent Triage</span>
        </Link>
      </div>
    </div>
  );
}
