import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, Calendar, Globe, ShieldCheck } from "lucide-react";
import { SPECIALISTS } from "@/lib/clinical-data";

export function generateStaticParams() {
  return SPECIALISTS.map((s) => ({ slug: s.slug }));
}

export default async function SpecialistProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = SPECIALISTS.find((s) => s.slug === slug);
  if (!doc) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/specialists"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted hover:text-indigo"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All Specialists
      </Link>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left 8 Cols: Monograph */}
        <div className="space-y-8 lg:col-span-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div
              className={`flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${doc.accentHue} font-serif text-5xl text-ink-inverse`}
            >
              {doc.initials}
            </div>
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-amber">
                {doc.title}
              </p>
              <h1 className="font-serif text-4xl font-medium text-ink sm:text-5xl">
                {doc.name}
              </h1>
              <p className="text-sm text-ink-secondary">{doc.credentials}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-hairline bg-surface p-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] uppercase text-ink-muted">
                Fellowship
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {doc.fellowship}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase text-ink-muted">
                Surgical Volume
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-ink">
                {doc.proceduresCount} Procedures
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase text-ink-muted">
                Languages
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                <Globe className="h-3.5 w-3.5 text-amber" />
                {doc.languages.join(", ")}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Clinical Philosophy
            </h2>
            <blockquote className="border-l-2 border-amber pl-5 font-serif text-xl italic leading-relaxed text-ink">
              &ldquo;{doc.philosophy}&rdquo;
            </blockquote>
            <p className="text-base leading-relaxed text-ink-secondary">
              {doc.bio}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Sub-Specialties
            </h2>
            <div className="flex flex-wrap gap-2">
              {doc.subSpecialties.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-4 py-1.5 text-sm text-ink"
                >
                  <Award className="h-3.5 w-3.5 text-amber" />
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Sticky Direct Slot Picker */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 rounded-2xl border border-hairline-strong bg-surface p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-teal">
                Accepting Patients
              </span>
              <ShieldCheck className="h-4 w-4 text-teal" />
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
              Next Available Slots
            </h2>
            <p className="mt-1 text-xs text-ink-secondary">
              Meridian Flagship Pavilion · Select a time to pre-fill booking.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2.5">
              {doc.slots.map((slot) => (
                <Link
                  key={slot}
                  href={`/book?doctor=${doc.slug}&slot=${encodeURIComponent(slot)}`}
                  className="flex items-center justify-between rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-indigo hover:bg-indigo hover:text-ink-inverse"
                >
                  <span className="font-mono text-xs">{slot}</span>
                  <span className="text-xs">Select →</span>
                </Link>
              ))}
            </div>

            <Link
              href={`/book?doctor=${doc.slug}`}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo px-5 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
            >
              <Calendar className="h-4 w-4" />
              <span>View Full Calendar</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
