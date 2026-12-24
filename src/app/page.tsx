import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Sparkles,
  AlertTriangle,
  SlidersHorizontal,
  ShieldCheck,
  Eye,
} from "lucide-react";
import { AnatomyExplorer } from "@/components/optical/AnatomyExplorer";
import { VisionSimulator } from "@/components/optical/VisionSimulator";
import { ClinicIntroSection } from "@/components/home/ClinicIntroSection";
import { AIConciergeIntroSection } from "@/components/home/AIConciergeIntroSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TechnologyShowcaseSection } from "@/components/home/TechnologyShowcaseSection";
import { KnowledgePreviewSection } from "@/components/home/KnowledgePreviewSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SPECIALISTS, TREATMENTS } from "@/lib/clinical-data";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. FULL-SCREEN CINEMATIC HERO — Obsidian + Macro Iris Photography */}
      <section className="relative flex min-h-[88vh] w-full items-center overflow-hidden bg-[#03060C] text-[#F8FAFC]">
        {/* Full-Bleed Photorealistic Human Iris */}
        <img
          src="/images/hero_iris.jpg"
          alt="Macro human iris illuminated in electric cyan and warm champagne light"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-90"
        />
        {/* Dramatic Atmospheric Vignette for Editorial Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03060C] via-[#03060C]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-[#03060C]/40"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00E5FF]/35 bg-[#050B18]/75 px-4 py-1.5 text-xs font-medium text-[#7DD3FC] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
              <span className="font-mono uppercase tracking-[0.2em]">
                Aurea Ocular · Vision Science Institute
              </span>
            </div>

            <h1 className="font-serif text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-[78px]">
              The future of{" "}
              <span className="bg-gradient-to-r from-[#00E5FF] via-[#7DD3FC] to-[#E2C799] bg-clip-text italic text-transparent">
                human sight.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              Where fellowship-trained ophthalmology meets sub-micron optical
              diagnostics, interactive 3D anatomy, and AI-guided patient care.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/book"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#00E5FF] px-7 py-4 text-sm font-bold text-[#03060C] shadow-[0_0_32px_rgba(0,229,255,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#7DD3FC]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Consultation</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/eye-anatomy"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm font-medium text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#00E5FF] hover:text-[#00E5FF]"
              >
                <Eye className="h-4 w-4 text-[#E2C799]" aria-hidden="true" />
                <span>Explore 3D Eye Lab</span>
              </Link>
            </div>

            {/* Precision Telemetry Strip */}
            <div className="grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
              <div>
                <p className="font-mono text-2xl font-semibold text-white">
                  20/15
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  Optical Target
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-[#00E5FF]">
                  3.9μm
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  OCT Precision
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-[#E2C799]">
                  AAA
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  Vision Comfort
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PEARL-WHITE CONTRAST BAND — Symptom Entry & Guided Navigation */}
      <section className="pearl-band border-b border-slate-200 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              Immediate Clinical Orientation
            </p>
            <Link
              href="/eye-concern-navigator"
              className="text-xs font-bold text-[#0B1F3A] hover:underline"
            >
              Open Interactive Concern Navigator →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/services/lasik-vision-correction"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#0B1F3A] hover:shadow-md"
            >
              <p className="font-serif text-xl font-semibold text-[#050B18]">
                LASIK &amp; Vision Correction
              </p>
              <p className="mt-1.5 text-xs text-slate-600">
                3D corneal tomography &amp; personalized laser sculpting.
              </p>
            </Link>
            <Link
              href="/services/cataract-care"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#0B1F3A] hover:shadow-md"
            >
              <p className="font-serif text-xl font-semibold text-[#050B18]">
                Night Glare &amp; Cataracts
              </p>
              <p className="mt-1.5 text-xs text-slate-600">
                Optical biometry &amp; customized intraocular lenses.
              </p>
            </Link>
            <Link
              href="/services/glaucoma"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#0B1F3A] hover:shadow-md"
            >
              <p className="font-serif text-xl font-semibold text-[#050B18]">
                Optic Nerve &amp; Pressure
              </p>
              <p className="mt-1.5 text-xs text-slate-600">
                Longitudinal RNFL OCT tracking &amp; preservation.
              </p>
            </Link>
            <Link
              href="/concierge?urgent=true"
              className="group rounded-2xl border border-rose-200 bg-rose-50/70 p-6 transition-all hover:-translate-y-1 hover:border-rose-500"
            >
              <p className="inline-flex items-center gap-1.5 font-serif text-xl font-semibold text-rose-700">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                Sudden Flashes / Floaters
              </p>
              <p className="mt-1.5 text-xs text-rose-900/80">
                Immediate urgent retinal triage &amp; same-day guidance.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. DARK OPTICAL SECTION — Clinic Introduction */}
      <ClinicIntroSection />

      {/* 4. EYE CARE SPECIALTY SHOWCASE — Editorial Index */}
      <section className="border-t border-hairline bg-surface/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="space-y-4 lg:sticky lg:top-28">
                  <p className="font-mono text-xs uppercase tracking-widest text-amber">
                    Clinical Departments
                  </p>
                  <h2 className="font-serif text-4xl font-medium leading-tight text-ink">
                    Specialized care for every layer of sight.
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    Explore our 8 ophthalmology departments—each pairing
                    fellowship leadership with micron-level diagnostics.
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-indigo hover:underline"
                  >
                    <span>Explore All 8 Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
                {TREATMENTS.slice(0, 5).map((t, idx) => (
                  <Link
                    key={t.slug}
                    href={`/services/${t.slug}`}
                    className="group flex flex-col justify-between gap-4 py-7 transition-colors hover:bg-subtle/60 sm:flex-row sm:items-center sm:px-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-indigo">
                          0{idx + 1}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                          {t.category} · {t.recovery}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-medium text-ink group-hover:text-indigo">
                        {t.name}
                      </h3>
                      <p className="max-w-xl text-sm text-ink-secondary">
                        {t.summary}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline-strong text-ink transition-all group-hover:border-indigo group-hover:bg-indigo group-hover:text-ink-inverse">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. FEATURED SPECIALISTS — Large Editorial Portrait Cards */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-amber">
                Surgical &amp; Diagnostic Leadership
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium text-ink sm:text-5xl">
                Featured Ophthalmologists.
              </h2>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo hover:underline"
            >
              <span>Explore Full Specialist Directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SPECIALISTS.map((doc) => (
              <Link
                key={doc.slug}
                href={`/doctors/${doc.slug}`}
                className="group relative overflow-hidden rounded-3xl border border-hairline bg-[#070D1D] text-white shadow-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-[#00E5FF]/60"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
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
                      <span className="font-serif text-6xl font-light opacity-25">
                        {doc.initials}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#03060C] via-[#03060C]/35 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#00E5FF]">
                      {doc.nextAvailable}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-white group-hover:text-[#7DD3FC]">
                      {doc.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#CBD5E1]">{doc.title}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 6. INTERACTIVE 3D EYE ANATOMY LAB */}
      <section className="border-t border-hairline bg-surface/60 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-indigo">
                  Interactive Optical Laboratory
                </p>
                <h2 className="mt-2 font-serif text-4xl font-medium text-ink sm:text-5xl">
                  Explore the architecture of human vision.
                </h2>
              </div>
              <Link
                href="/eye-anatomy"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo hover:underline"
              >
                <span>Open Full Anatomy Lab</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <AnatomyExplorer initialId="cornea" />
          </ScrollReveal>
        </div>
      </section>

      {/* 7. LIVE VISION SIMULATOR */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-amber">
                Optical Perception Simulator
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium text-ink sm:text-5xl">
                Compare visual conditions against 20/20 clarity.
              </h2>
            </div>
            <Link
              href="/vision-experience"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo hover:underline"
            >
              <span>Full-Screen Simulator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <VisionSimulator />
        </ScrollReveal>
      </section>

      {/* 8. AI CONCIERGE INTRODUCTION */}
      <AIConciergeIntroSection />

      {/* 9. PATIENT EXPERIENCE & TESTIMONIALS */}
      <TestimonialsSection />

      {/* 10. ADVANCED CLINICAL TECHNOLOGY */}
      <TechnologyShowcaseSection />

      {/* 11. EYE HEALTH KNOWLEDGE PREVIEW */}
      <KnowledgePreviewSection />

      {/* 12. CINEMATIC APPOINTMENT CTA */}
      <section className="relative overflow-hidden bg-[#03060C] py-24 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,229,255,0.22),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#E2C799]">
            <ShieldCheck className="h-4 w-4 text-[#00E5FF]" />
            Accepting New Patients &amp; Second Opinions
          </span>
          <h2 className="mt-4 font-serif text-4xl font-medium sm:text-6xl">
            Experience clarity designed around your eyes.
          </h2>
          <p className="mt-4 text-base text-[#CBD5E1]">
            Book a comprehensive diagnostic evaluation online in under two
            minutes, or speak with our AI Ocular Concierge for guidance.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-[#00E5FF] px-8 py-4 text-sm font-bold text-[#03060C] shadow-[0_0_32px_rgba(0,229,255,0.4)] transition-transform hover:-translate-y-0.5"
            >
              <Calendar className="h-4 w-4" />
              <span>Schedule Your Exam</span>
            </Link>
            <Link
              href="/concierge"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
            >
              <Sparkles className="h-4 w-4 text-[#E2C799]" />
              <span>Ask AI Concierge</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
