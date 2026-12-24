import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Clock, Eye } from "lucide-react";
import { SPECIALISTS, TREATMENTS } from "@/lib/clinical-data";
import { AnatomyExplorer } from "@/components/optical/AnatomyExplorer";

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);
  if (!treatment) notFound();

  const leadDoc = SPECIALISTS.find((s) => s.slug === treatment.leadSpecialistSlug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/conditions"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted hover:text-indigo"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Conditions &amp; Treatments
      </Link>

      {/* Hero */}
      <div className="mt-6 grid grid-cols-1 gap-8 border-b border-hairline pb-12 lg:grid-cols-12 lg:items-end">
        <div className="space-y-4 lg:col-span-8">
          <span className="font-mono text-xs uppercase tracking-widest text-amber">
            {treatment.category} Department
          </span>
          <h1 className="font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
            {treatment.name}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
            {treatment.overview}
          </p>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-hairline bg-surface p-6 lg:col-span-4">
          <div className="flex items-center justify-between text-xs text-ink-secondary">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amber" /> Duration
            </span>
            <span className="font-mono font-medium text-ink">{treatment.duration}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-ink-secondary">
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5 text-teal" /> Recovery
            </span>
            <span className="font-mono font-medium text-ink">{treatment.recovery}</span>
          </div>
          <div className="border-t border-hairline pt-3">
            <p className="font-mono text-xs text-ink-muted">Estimated Investment</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-ink">
              {treatment.priceRange}
            </p>
          </div>
          <Link
            href={`/book?service=${treatment.slug}`}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-indigo px-5 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
          >
            <Calendar className="h-4 w-4" />
            <span>Book Evaluation</span>
          </Link>
        </div>
      </div>

      {/* Interactive Anatomy Focus */}
      <section className="py-14">
        <h2 className="mb-6 font-serif text-3xl font-medium text-ink">
          Target Ocular Anatomy
        </h2>
        <AnatomyExplorer initialId={treatment.anatomyId} />
      </section>

      {/* Procedure Timeline */}
      <section className="border-t border-hairline py-14">
        <h2 className="mb-8 font-serif text-3xl font-medium text-ink">
          Care Pathway &amp; Timeline
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {treatment.timeline.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl border border-hairline bg-surface p-6"
            >
              <span className="font-mono text-xs font-semibold text-amber">
                STEP {step.step}
              </span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Candidacy & Lead Specialist */}
      <section className="grid grid-cols-1 gap-8 border-t border-hairline py-14 lg:grid-cols-12">
        <div className="rounded-2xl border border-hairline bg-surface p-8 lg:col-span-7">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Typical Candidacy Indicators
          </h2>
          <ul className="mt-5 space-y-3">
            {treatment.candidacy.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ink-secondary">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {leadDoc && (
          <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-amber">
                Lead Department Specialist
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                {leadDoc.name}
              </h3>
              <p className="text-sm text-ink-secondary">{leadDoc.title}</p>
              <p className="mt-3 text-xs text-ink-muted">{leadDoc.fellowship}</p>
            </div>
            <Link
              href={`/specialists/${leadDoc.slug}`}
              className="mt-6 inline-flex items-center justify-center rounded-full border border-hairline-strong px-5 py-2.5 text-sm font-medium text-ink hover:border-indigo hover:text-indigo"
            >
              View Surgeon Profile &amp; Slots
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
