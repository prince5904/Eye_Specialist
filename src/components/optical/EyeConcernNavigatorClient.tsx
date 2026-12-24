"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  PhoneCall,
  RotateCcw,
} from "lucide-react";

const SYMPTOMS = [
  { id: "blur-distance", label: "Blurry distance vision", urgent: false, service: "lasik-vision-correction" },
  { id: "night-glare", label: "Halos or glare at night", urgent: false, service: "cataract-care" },
  { id: "dry-burning", label: "Dry, burning, or gritty eyes", urgent: false, service: "dry-eye-treatment" },
  { id: "reading-strain", label: "Reading fatigue or headaches", urgent: false, service: "comprehensive-eye-exam" },
  { id: "diabetic-check", label: "Annual diabetic eye screening", urgent: false, service: "diabetic-eye-screening" },
  { id: "child-squint", label: "Child squinting or screen strain", urgent: false, service: "pediatric-eye-care" },
  { id: "sudden-flashes", label: "Sudden flashes of light or new floaters", urgent: true, service: "retina-care" },
  { id: "vision-curtain", label: "Sudden vision loss or dark curtain", urgent: true, service: "retina-care" },
];

export function EyeConcernNavigatorClient() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [onset, setOnset] = useState<"gradual" | "recent" | "sudden">("gradual");

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const selectedItems = SYMPTOMS.filter((s) => selected.includes(s.id));
  const hasUrgent =
    selectedItems.some((s) => s.urgent) || onset === "sudden";
  const recommendedSlugs = Array.from(
    new Set(selectedItems.map((s) => s.service))
  );

  const reset = () => {
    setStep(1);
    setSelected([]);
    setOnset("gradual");
  };

  return (
    <div className="mx-auto max-w-4xl rounded-3xl border border-hairline bg-surface p-6 shadow-sm sm:p-10">
      {/* Step Progress Header */}
      <div className="mb-8 flex items-center justify-between border-b border-hairline pb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-amber">
          Step {step} of 3 · Guided Care Navigator
        </span>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={`h-1.5 w-8 rounded-full transition-colors ${
                n <= step ? "bg-indigo" : "bg-hairline"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step 1: Select Concerns */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-serif text-3xl font-medium text-ink">
              What visual concerns are you noticing?
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Select all that apply. Educational guidance only—never a diagnosis.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SYMPTOMS.map((s) => {
              const active = selected.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => toggle(s.id)}
                  aria-pressed={active}
                  className={`flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition-all ${
                    active
                      ? s.urgent
                        ? "border-crimson bg-crimson-soft text-crimson"
                        : "border-indigo bg-indigo text-ink-inverse"
                      : "border-hairline bg-canvas text-ink hover:border-indigo"
                  }`}
                >
                  <span>{s.label}</span>
                  {active && <Check className="h-4 w-4 shrink-0" />}
                </button>
              );
            })}
          </div>
          <div className="flex justify-end pt-4">
            <button
              type="button"
              disabled={selected.length === 0}
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover disabled:opacity-40"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Onset & Timing */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-serif text-3xl font-medium text-ink">
              How quickly did these changes begin?
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Timing helps determine whether routine scheduling or urgent
              same-day evaluation is safest.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                id: "gradual" as const,
                title: "Gradual",
                desc: "Developing over months or years",
              },
              {
                id: "recent" as const,
                title: "Recent",
                desc: "Noticed over the past few weeks",
              },
              {
                id: "sudden" as const,
                title: "Sudden / Acute",
                desc: "Started within hours or last 24–48h",
              },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setOnset(opt.id)}
                aria-pressed={onset === opt.id}
                className={`rounded-2xl border p-5 text-left transition-all ${
                  onset === opt.id
                    ? opt.id === "sudden"
                      ? "border-crimson bg-crimson-soft text-crimson"
                      : "border-indigo bg-indigo text-ink-inverse"
                    : "border-hairline bg-canvas text-ink hover:border-indigo"
                }`}
              >
                <p className="font-serif text-xl font-semibold">{opt.title}</p>
                <p className="mt-1 text-xs opacity-80">{opt.desc}</p>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 text-sm font-medium text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
            >
              <span>View Guidance</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Safe Educational Guidance & Clinic Services */}
      {step === 3 && (
        <div className="space-y-6">
          {hasUrgent ? (
            <div className="space-y-4 rounded-2xl border border-crimson bg-crimson-soft/60 p-6">
              <div className="flex items-center gap-2 font-semibold text-crimson">
                <AlertTriangle className="h-5 w-5" />
                <span>Urgent Same-Day Ophthalmic Evaluation Recommended</span>
              </div>
              <p className="text-sm leading-relaxed text-ink">
                Sudden visual changes, flashes of light, new floaters, or a
                shadow over your vision should be examined promptly by an
                ophthalmologist. Please contact our urgent line or your nearest
                eye emergency department right away.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="tel:+18005550194"
                  className="inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <PhoneCall className="h-4 w-4" />
                  Urgent Line: +1 (800) 555-0194
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-crimson bg-surface px-5 py-2.5 text-sm font-semibold text-crimson"
                >
                  Clinic Location &amp; Hours
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <h2 className="font-serif text-3xl font-medium text-ink">
                Recommended Educational Pathways
              </h2>
              <p className="text-sm text-ink-secondary">
                Based on your selections, these Aurea Ocular departments offer
                relevant evaluations and specialist guidance:
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {recommendedSlugs.map((slug) => (
                  <Link
                    key={slug}
                    href={`/services/${slug}`}
                    className="flex items-center justify-between rounded-xl border border-hairline bg-canvas px-5 py-4 text-sm font-semibold text-indigo transition-colors hover:border-indigo"
                  >
                    <span className="capitalize">{slug.replace(/-/g, " ")}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Consultation</span>
                </Link>
                <Link
                  href="/doctors"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-6 py-3 text-sm font-medium text-ink hover:border-indigo"
                >
                  <span>Explore Specialists</span>
                </Link>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-hairline pt-4">
            <p className="font-mono text-[10px] text-ink-muted">
              Educational guidance only—never a medical diagnosis or prescription.
            </p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Start Over
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
