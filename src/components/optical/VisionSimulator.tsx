"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, SlidersHorizontal, Sun, Moon } from "lucide-react";

type SimMode = "clear" | "blur" | "haze" | "contrast" | "glare";

const MODES: {
  id: SimMode;
  label: string;
  spec: string;
  description: string;
  treatmentSlug: string;
  treatmentLabel: string;
}[] = [
  {
    id: "clear",
    label: "Clear Vision",
    spec: "20/20 Optical Baseline",
    description:
      "Incoming light rays focus cleanly on the macula with crisp edges, natural color saturation, and minimal stray light.",
    treatmentSlug: "comprehensive-eye-exam",
    treatmentLabel: "Maintain With Comprehensive Exam",
  },
  {
    id: "blur",
    label: "Blur Effect",
    spec: "Refractive Defocus",
    description:
      "Simulates unfocused distance clarity (such as myopia or astigmatism) when light focuses in front of or unevenly on the retina.",
    treatmentSlug: "lasik-vision-correction",
    treatmentLabel: "Explore LASIK & Vision Correction",
  },
  {
    id: "haze",
    label: "Haze Effect",
    spec: "Crystalline Lens Clouding",
    description:
      "Simulates the milky veil and warm yellowing associated with cataracts as the natural lens scatters incoming light.",
    treatmentSlug: "cataract-care",
    treatmentLabel: "Explore Cataract Care",
  },
  {
    id: "contrast",
    label: "Contrast Reduction",
    spec: "Low Contrast Sensitivity",
    description:
      "Simulates difficulty distinguishing subtle edges, steps, or grey text in dim environments—common in early optic nerve or lens changes.",
    treatmentSlug: "glaucoma",
    treatmentLabel: "Explore Glaucoma & Diagnostic Care",
  },
  {
    id: "glare",
    label: "Glare Simulation",
    spec: "Night Halos & Starbursts",
    description:
      "Simulates bright radial halos and light bloom around oncoming headlights and streetlamps during evening driving.",
    treatmentSlug: "cataract-care",
    treatmentLabel: "Explore Night-Vision & Lens Evaluation",
  },
];

export function VisionSimulator() {
  const [mode, setMode] = useState<SimMode>("glare");
  const [scene, setScene] = useState<"night" | "day">("night");
  const [split, setSplit] = useState(52);
  const [intensity, setIntensity] = useState(72);

  const active = MODES.find((m) => m.id === mode) ?? MODES[0];
  const f = mode === "clear" ? 0 : intensity / 100;

  const getFilterStyle = (): React.CSSProperties => {
    switch (mode) {
      case "clear":
        return {};
      case "blur":
        return { filter: `blur(${(f * 6.5).toFixed(1)}px)` };
      case "haze":
        return {
          filter: `blur(${(f * 3.2).toFixed(1)}px) sepia(${(f * 0.5).toFixed(2)}) brightness(${1 + f * 0.28}) contrast(${1 - f * 0.35})`,
        };
      case "contrast":
        return {
          filter: `contrast(${(1 - f * 0.62).toFixed(2)}) saturate(${(1 - f * 0.55).toFixed(2)})`,
        };
      case "glare":
        return {
          filter: `blur(${(f * 1.4).toFixed(1)}px) brightness(${1 + f * 0.22}) contrast(${1 + f * 0.1})`,
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Educational Non-Diagnostic Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-hairline bg-subtle px-4 py-3 text-xs text-ink-secondary">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
        <p>
          <strong className="text-ink">Educational Visualization Only:</strong>{" "}
          This simulator illustrates general optical effects and is{" "}
          <strong>not</strong> a medical or diagnostic vision test.
        </p>
      </div>

      {/* Dark Optical Comparison Chamber */}
      <div className="relative overflow-hidden rounded-3xl border border-hairline-strong bg-chamber p-4 text-ink-inverse shadow-2xl sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-inverse/80">
          <span>Left: {active.label} ({active.spec})</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setScene("night")}
              aria-pressed={scene === "night"}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] transition-colors ${
                scene === "night"
                  ? "bg-amber text-chamber font-semibold"
                  : "border border-ink-inverse/25 text-ink-inverse/75"
              }`}
            >
              <Moon className="h-3 w-3" /> Night
            </button>
            <button
              type="button"
              onClick={() => setScene("day")}
              aria-pressed={scene === "day"}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] transition-colors ${
                scene === "day"
                  ? "bg-amber text-chamber font-semibold"
                  : "border border-ink-inverse/25 text-ink-inverse/75"
              }`}
            >
              <Sun className="h-3 w-3" /> Daylight
            </button>
          </div>
          <span>Right: Clear 20/20 Reference</span>
        </div>

        {/* Split Comparison Viewport */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-ink-inverse/15 bg-[#101622]">
          <SceneArtwork scene={scene} />

          {/* Left Simulated Layer */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <div className="h-full w-full transition-[filter] duration-150" style={getFilterStyle()}>
              <SceneArtwork scene={scene} />
            </div>

            {/* Glare Radial Starburst Overlay */}
            {mode === "glare" && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  opacity: f,
                  background:
                    "radial-gradient(circle at 38% 79%, rgba(255,244,210,0.85) 0%, rgba(255,210,130,0.35) 14%, transparent 34%), radial-gradient(circle at 43% 79%, rgba(255,244,210,0.85) 0%, rgba(255,210,130,0.35) 14%, transparent 34%)",
                }}
              />
            )}

            {/* Haze Atmospheric Veil */}
            {mode === "haze" && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundColor: `rgba(245, 236, 215, ${(f * 0.28).toFixed(2)})`,
                }}
              />
            )}
          </div>

          {/* Vertical Optical Divider */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-amber shadow-[0_0_12px_rgba(200,138,59,0.9)]"
            style={{ left: `${split}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-amber bg-chamber text-amber shadow-lg">
              <SlidersHorizontal className="h-4 w-4" />
            </div>
          </div>

          <input
            type="range"
            min={5}
            max={95}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Compare simulated optical effect versus clear 20/20 reference"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>

      {/* Control Deck */}
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-hairline bg-surface p-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Select Optical Simulation
          </p>
          <div className="flex flex-wrap gap-2">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                aria-pressed={mode === m.id}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  mode === m.id
                    ? "bg-indigo text-ink-inverse"
                    : "border border-hairline-strong bg-canvas text-ink-secondary hover:border-indigo hover:text-ink"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="pt-2">
            <div className="flex items-center justify-between text-xs font-medium text-ink-secondary">
              <label htmlFor="sim-intensity">Effect Intensity</label>
              <span className="font-mono text-ink">
                {mode === "clear" ? "0% (Baseline)" : `${intensity}%`}
              </span>
            </div>
            <input
              id="sim-intensity"
              type="range"
              min={15}
              max={100}
              disabled={mode === "clear"}
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="mt-2 w-full accent-[#1B2A4A] disabled:opacity-40"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between border-t border-hairline pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber">
              {active.spec}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {active.description}
            </p>
          </div>
          <Link
            href={`/services/${active.treatmentSlug}`}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-ink-inverse transition-colors hover:bg-indigo-hover"
          >
            <span>{active.treatmentLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function SceneArtwork({ scene }: { scene: "night" | "day" }) {
  const isDay = scene === "day";
  return (
    <svg
      viewBox="0 0 960 540"
      className="h-full w-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${scene}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDay ? "#7BA2C9" : "#0E1729"} />
          <stop offset="55%" stopColor={isDay ? "#C5D9EB" : "#1E2F4D"} />
          <stop
            offset="100%"
            stopColor={isDay ? "#F5EBD9" : "#C88A3B"}
            stopOpacity={isDay ? "1" : "0.45"}
          />
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill={`url(#sky-${scene})`} />
      <rect x="70" y="180" width="140" height="240" fill={isDay ? "#D9D6CE" : "#131B2B"} />
      <rect x="230" y="120" width="180" height="300" fill={isDay ? "#E6E3DC" : "#182236"} />
      <rect x="440" y="160" width="160" height="260" fill={isDay ? "#CFCBC2" : "#141D2E"} />
      <rect x="630" y="110" width="220" height="310" fill={isDay ? "#DFDCD4" : "#19253B"} />
      {[250, 290, 330, 370].map((x) =>
        [150, 195, 240, 285].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="22"
            height="14"
            fill={isDay ? "#4A5E7A" : "#F5EBD9"}
            opacity={isDay ? "0.45" : "0.85"}
          />
        ))
      )}
      <rect x="0" y="400" width="960" height="140" fill={isDay ? "#3A404D" : "#0A0E16"} />
      <line
        x1="480"
        y1="400"
        x2="480"
        y2="540"
        stroke="#C88A3B"
        strokeWidth="3"
        strokeDasharray="16 14"
      />
      <circle cx="360" cy="430" r="10" fill="#FFF8E7" />
      <circle cx="410" cy="430" r="10" fill="#FFF8E7" />
      <rect x="665" y="210" width="150" height="54" rx="6" fill="#F7F6F2" />
      <text
        x="740"
        y="244"
        textAnchor="middle"
        fill="#111318"
        fontFamily="monospace"
        fontSize="22"
        fontWeight="700"
      >
        20/20 CLEAR
      </text>
    </svg>
  );
}
