"use client";

import React, { useState } from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { FACILITY_SUITES } from "@/lib/clinical-data";

const SUITE_HOTSPOTS: Record<
  string,
  { id: string; label: string; x: number; y: number; detail: string }[]
> = {
  arrival: [
    { id: "h1", label: "2700K Diffused Lighting", x: 30, y: 38, detail: "Zero direct overhead glare for dilated eyes." },
    { id: "h2", label: "Quiet Check-In Desk", x: 68, y: 60, detail: "Contactless tablet intake with large-print support." },
  ],
  "oct-suite": [
    { id: "h3", label: "Spectral-Domain OCT", x: 35, y: 52, detail: "3.9-micron cross-sectional macular & RNFL imaging." },
    { id: "h4", label: "Scheimpflug Tomographer", x: 70, y: 45, detail: "138,000-point 3D corneal elevation mapping." },
  ],
  "laser-suite": [
    { id: "h5", label: "Femtosecond Laser Platform", x: 50, y: 50, detail: "Temperature and humidity locked optical calibration." },
    { id: "h6", label: "HEPA Laminar Airflow", x: 25, y: 28, detail: "ISO-class sterile air filtration." },
  ],
  recovery: [
    { id: "h7", label: "Dimmed Recovery Bay", x: 42, y: 55, detail: "Private reclining suite with warm acoustic paneling." },
    { id: "h8", label: "Care Coordinator Station", x: 74, y: 48, detail: "Personalized eye-drop schedule walkthrough." },
  ],
};

export function FacilitiesTourClient() {
  const [activeId, setActiveId] = useState(FACILITY_SUITES[0].id);
  const active =
    FACILITY_SUITES.find((s) => s.id === activeId) ?? FACILITY_SUITES[0];
  const hotspots = SUITE_HOTSPOTS[active.id] ?? [];
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(
    hotspots[0]?.id ?? ""
  );

  const handleSuiteChange = (id: string) => {
    setActiveId(id);
    const nextSpots = SUITE_HOTSPOTS[id] ?? [];
    setSelectedHotspotId(nextSpots[0]?.id ?? "");
  };

  const activeHotspot =
    hotspots.find((h) => h.id === selectedHotspotId) ?? hotspots[0];

  return (
    <div className="space-y-6">
      {/* Interactive Virtual Pavilion Viewport */}
      <div
        className={`relative overflow-hidden rounded-3xl border border-hairline-strong bg-gradient-to-br ${active.accent} p-6 text-ink-inverse shadow-2xl sm:p-10`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest text-amber">
          <span>{active.code} · Interactive Pavilion Explorer</span>
          <span>{active.lighting}</span>
        </div>

        <div className="relative mt-6 grid min-h-[260px] grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="font-serif text-4xl font-medium sm:text-5xl">
              {active.name}
            </h2>
            <p className="text-base leading-relaxed text-ink-inverse/85">
              {active.description}
            </p>
            <p className="font-mono text-xs text-ink-inverse/75">
              EQUIPMENT: {active.equipment}
            </p>
          </div>

          {/* Interactive Room Hotspots */}
          <div className="relative h-56 rounded-2xl border border-ink-inverse/20 bg-chamber/45 p-4 backdrop-blur-sm lg:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-inverse/65">
              Select an equipment hotspot inside this suite
            </p>
            {hotspots.map((spot) => {
              const isSelected = spot.id === activeHotspot?.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedHotspotId(spot.id)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-pressed={isSelected}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] transition-all ${
                    isSelected
                      ? "bg-amber text-chamber font-semibold ring-4 ring-amber/30"
                      : "border border-ink-inverse/35 bg-chamber-elevated text-ink-inverse hover:border-amber"
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  <span>{spot.label}</span>
                </button>
              );
            })}
            {activeHotspot && (
              <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-ink-inverse/15 bg-chamber/85 px-4 py-2.5 text-xs text-ink-inverse">
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {activeHotspot.label}:
                </span>{" "}
                {activeHotspot.detail}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Suite Switcher */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {FACILITY_SUITES.map((suite) => (
          <button
            key={suite.id}
            type="button"
            onClick={() => handleSuiteChange(suite.id)}
            aria-pressed={suite.id === activeId}
            className={`rounded-2xl border p-4 text-left transition-colors ${
              suite.id === activeId
                ? "border-indigo bg-indigo text-ink-inverse"
                : "border-hairline bg-surface text-ink hover:border-indigo"
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-wider opacity-75">
              {suite.code}
            </p>
            <p className="mt-1 font-serif text-lg font-semibold">
              {suite.name}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
