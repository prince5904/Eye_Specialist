import { Star } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const TESTIMONIALS = [
  {
    name: "Maya R.",
    procedure: "SMILE Pro Refractive",
    outcome: "20/400 → 20/15",
    quote:
      "Walking into Aurea felt like entering a Swiss design gallery, not a surgery center. The 10-second laser was completely painless, and I drove myself to my next-day checkup.",
  },
  {
    name: "Arthur H., 68",
    procedure: "Laser Cataract & EDOF IOL",
    outcome: "Night Glare Eliminated",
    quote:
      "The website's High-Contrast and Large Text mode was the first time I could actually read a clinic site comfortably. Dr. Okafor walked me through every lens option with patience.",
  },
  {
    name: "David C.",
    procedure: "Glaucoma & OCT Care",
    outcome: "IOP Stabilized · 14 mmHg",
    quote:
      "Being able to review my annotated OCT scans and eye-drop schedule in the Patient Portal turned quarterly anxiety into complete peace of mind.",
  },
];

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber">
              Verified Patient Outcomes
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-serif text-4xl font-medium text-ink"
            >
              Clarity experienced firsthand.
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-ink-secondary">
            <Star className="h-4 w-4 fill-amber text-amber" aria-hidden="true" />
            <span>4.98 / 5.0 · 1,420+ Verified Clinical Reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-7"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {item.procedure}
                  </span>
                  <span className="rounded-full bg-teal-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-teal">
                    {item.outcome}
                  </span>
                </div>
                <blockquote className="font-serif text-xl leading-relaxed text-ink">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-hairline pt-4 text-xs font-semibold text-ink-secondary">
                {item.name} · Verified Aurea Patient
              </figcaption>
            </figure>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
