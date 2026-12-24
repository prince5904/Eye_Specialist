"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Sparkles, ZoomIn, ZoomOut } from "lucide-react";
import { ANATOMY_STRUCTURES } from "@/lib/clinical-data";
import { useVisionComfort } from "@/components/accessibility/VisionComfortProvider";

const FOCUS_PRESETS: Record<string, { scale: number; tx: number; ty: number }> = {
  cornea: { scale: 1.32, tx: 14, ty: 0 },
  iris: { scale: 1.36, tx: 10, ty: 6 },
  lens: { scale: 1.38, tx: 5, ty: 0 },
  macula: { scale: 1.32, tx: -12, ty: 2 },
  "optic-nerve": { scale: 1.35, tx: -15, ty: -6 },
};

export function AnatomyExplorer({ initialId = "cornea" }: { initialId?: string }) {
  const { reducedMotion } = useVisionComfort();
  const [activeId, setActiveId] = useState(initialId);
  const [zoom, setZoom] = useState(1.08);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [focusOffset, setFocusOffset] = useState({ tx: 0, ty: 0 });

  const active =
    ANATOMY_STRUCTURES.find((s) => s.id === activeId) ?? ANATOMY_STRUCTURES[0];

  const selectStructure = (id: string) => {
    setActiveId(id);
    if (!reducedMotion && FOCUS_PRESETS[id]) {
      setZoom(FOCUS_PRESETS[id].scale);
      setFocusOffset({ tx: FOCUS_PRESETS[id].tx, ty: FOCUS_PRESETS[id].ty });
    }
  };

  const resetView = () => {
    setZoom(1.04);
    setFocusOffset({ tx: 0, ty: 0 });
    setTilt({ x: 0, y: 0 });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: ny * -5, y: nx * 5 });
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left 7 Cols: Immersive Dark Optical Laboratory */}
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-3xl border border-[#00E5FF]/25 bg-[#03060C] p-5 text-[#F8FAFC] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8)] sm:p-7">
          {/* HUD Top Bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest text-[#94A3B8]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
              Optical Lab · 3D Anatomical Cross-Section
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.75, +(z + 0.18).toFixed(2)))}
                aria-label="Zoom in"
                className="rounded-full border border-white/15 bg-white/5 p-1.5 text-white hover:border-[#00E5FF] hover:text-[#00E5FF]"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1.0, +(z - 0.18).toFixed(2)))}
                aria-label="Zoom out"
                className="rounded-full border border-white/15 bg-white/5 p-1.5 text-white hover:border-[#00E5FF] hover:text-[#00E5FF]"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={resetView}
                aria-label="Reset camera view"
                className="rounded-full border border-white/15 bg-white/5 p-1.5 text-white hover:border-[#00E5FF] hover:text-[#00E5FF]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Realistic 3D Cutaway Viewport */}
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#020408]"
            style={{ perspective: "1100px" }}
          >
            <div
              className="relative h-full w-full transition-transform duration-500 ease-out"
              style={{
                transform: reducedMotion
                  ? "none"
                  : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${zoom}) translate(${focusOffset.tx}%, ${focusOffset.ty}%)`,
              }}
            >
              <img
                src="/images/eye_anatomy_3d.jpg"
                alt="Photorealistic 3D anatomical cross-section of a human eye showing cornea, iris, crystalline lens, retina, and optic nerve"
                className="h-full w-full object-cover"
              />

              {/* Subtle Optical Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_50%,rgba(3,6,12,0.65)_100%)]"
              />

              {/* Glowing Electric-Cyan Anatomical Hotspots */}
              {ANATOMY_STRUCTURES.map((item) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectStructure(item.id)}
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                    aria-pressed={isSelected}
                    aria-label={`Inspect ${item.name}`}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold transition-all ${
                      isSelected
                        ? "scale-110 bg-[#00E5FF] text-[#03060C] shadow-[0_0_24px_rgba(0,229,255,0.95)] ring-4 ring-[#00E5FF]/35"
                        : "border border-[#7DD3FC]/60 bg-[#050B18]/80 text-[#F8FAFC] backdrop-blur-md hover:border-[#00E5FF] hover:text-[#00E5FF]"
                    }`}
                  >
                    {item.code}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clickable Anatomical Structure Pills */}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
            {ANATOMY_STRUCTURES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectStructure(item.id)}
                aria-pressed={item.id === activeId}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                  item.id === activeId
                    ? "bg-[#00E5FF] text-[#03060C] font-semibold shadow-[0_0_16px_rgba(0,229,255,0.4)]"
                    : "border border-white/15 bg-white/5 text-[#CBD5E1] hover:border-[#00E5FF] hover:text-white"
                }`}
              >
                {item.code} · {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right 5 Cols: Contextual Glassmorphic Clinical Inspector */}
      <div className="lg:col-span-5">
        <div className="glass-card flex h-full flex-col justify-between rounded-3xl border border-hairline-strong p-7 sm:p-9">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo">
                Structure {active.code}
              </span>
              <span className="rounded-full border border-hairline bg-subtle px-3 py-1 font-mono text-[11px] text-amber">
                {active.subtitle}
              </span>
            </div>

            <h3 className="font-serif text-4xl font-medium text-ink">
              {active.name}
            </h3>

            <p className="text-sm leading-relaxed text-ink-secondary">
              {active.description}
            </p>

            <div className="rounded-2xl border border-hairline bg-canvas/70 p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Optical Function
              </p>
              <p className="mt-1.5 text-sm font-medium text-ink">
                {active.opticalRole}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-3 border-t border-hairline pt-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Associated Precision Service
            </p>
            <Link
              href={`/services/${active.relatedTreatmentSlug}`}
              className="group flex items-center justify-between rounded-2xl bg-indigo px-5 py-3.5 text-sm font-semibold text-ink-inverse shadow-lg transition-all hover:-translate-y-0.5 hover:bg-indigo-hover"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                {active.relatedTreatmentName}
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
