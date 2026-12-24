import Link from "next/link";
import { AlertTriangle, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function AIConciergeIntroSection() {
  return (
    <section
      aria-labelledby="ai-concierge-heading"
      className="border-y border-hairline bg-surface py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                24/7 Intelligent Patient Assistance
              </span>
              <h2
                id="ai-concierge-heading"
                className="font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl"
              >
                Meet the Aurea AI Ocular Concierge.
              </h2>
              <p className="text-base leading-relaxed text-ink-secondary">
                Compare SMILE Pro vs. LASIK, verify insurance coverage, or check
                whether sudden visual symptoms require same-day retinal care.
                Built with deterministic red-flag safety guardrails—never a
                replacement for your ophthalmologist.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/concierge"
                  className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse transition-colors hover:bg-indigo-hover"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/concierge?urgent=true"
                  className="inline-flex items-center gap-2 rounded-full border border-crimson/40 bg-crimson-soft/40 px-5 py-3 text-sm font-medium text-crimson transition-colors hover:border-crimson"
                >
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  <span>Urgent Symptom Check</span>
                </Link>
              </div>
            </div>

            {/* Interactive Preview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-hairline-strong bg-canvas p-6 shadow-sm sm:p-8">
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-ink">
                    Aurea Concierge · Clinical Guardrails Active
                  </span>
                  <ShieldCheck className="h-4 w-4 text-teal" aria-hidden="true" />
                </div>

                <div className="mt-5 space-y-4 text-sm">
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-indigo px-4 py-3 text-ink-inverse">
                    I&apos;m 54 and noticing halos around headlights at night. Am
                    I a candidate for LASIK or cataract evaluation?
                  </div>

                  <div className="max-w-[92%] space-y-3 rounded-2xl rounded-bl-sm border border-hairline bg-surface p-4 text-ink-secondary">
                    <p>
                      At 54, night glare and halos are frequently linked to early
                      crystalline lens changes rather than corneal power alone.
                      Our surgeons typically recommend a{" "}
                      <strong className="text-ink">
                        Comprehensive Lens &amp; Cataract Biometry Exam
                      </strong>{" "}
                      with Dr. Amara Okafor.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Link
                        href="/conditions/cataract-iol"
                        className="rounded-full bg-subtle px-3 py-1 font-mono text-[11px] font-medium text-indigo hover:bg-indigo hover:text-ink-inverse"
                      >
                        Explore Cataract &amp; IOLs →
                      </Link>
                      <Link
                        href="/book?service=cataract-iol"
                        className="rounded-full bg-amber-soft px-3 py-1 font-mono text-[11px] font-medium text-ink hover:bg-amber hover:text-chamber"
                      >
                        Pre-Fill Booking →
                      </Link>
                    </div>
                  </div>
                </div>

                <p className="mt-5 border-t border-hairline pt-3 font-mono text-[10px] text-ink-muted">
                  Educational guidance &amp; scheduling assistance only—not a
                  medical diagnosis.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
