import Link from "next/link";
import { ArrowRight, Building2, Clock, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ClinicIntroSection() {
  return (
    <section
      aria-labelledby="clinic-intro-heading"
      className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-amber">
              The Institute
            </p>
            <h2
              id="clinic-intro-heading"
              className="font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl"
            >
              An architectural sanctuary built for sensitive eyes.
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary">
              Designed around diffused daylight, warm alabaster acoustics, and
              unhurried 60-minute diagnostic appointments, Aurea Ocular replaces
              sterile hospital corridors with calm Swiss clinical precision.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-indigo hover:underline"
            >
              <span>Discover Our Philosophy &amp; Pavilion</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6">
              <ShieldCheck className="h-5 w-5 text-teal" aria-hidden="true" />
              <div className="mt-6">
                <p className="font-mono text-xs text-ink-muted">GOVERNANCE</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                  Fellowship Led
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  Every scan is reviewed directly by a sub-specialty surgeon.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6">
              <Building2 className="h-5 w-5 text-amber" aria-hidden="true" />
              <div className="mt-6">
                <p className="font-mono text-xs text-ink-muted">ERGONOMICS</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                  Glare-Free Suites
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  Indirect lighting tailored for dilated and photophobic eyes.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6">
              <Clock className="h-5 w-5 text-indigo" aria-hidden="true" />
              <div className="mt-6">
                <p className="font-mono text-xs text-ink-muted">CONTINUITY</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                  45–60 Min Exams
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  Unrushed OCT walkthroughs and digital post-op care tracking.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
