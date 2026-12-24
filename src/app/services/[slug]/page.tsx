import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Clock, Eye, HelpCircle } from "lucide-react";
import { SPECIALISTS, TREATMENTS } from "@/lib/clinical-data";
import { AnatomyExplorer } from "@/components/optical/AnatomyExplorer";

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);
  if (!treatment) notFound();

  const leadDoc = SPECIALISTS.find((s) => s.slug === treatment.leadSpecialistSlug);

  return (
    <div className="flex flex-col">
      {/* Varied Hero Composition Based on Treatment Layout Variant */}
      {treatment.layoutVariant === "optical-chamber" ? (
        <section className="bg-chamber py-16 text-ink-inverse">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-inverse/70 hover:text-amber"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Eye Care Services
            </Link>
            <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="space-y-4 lg:col-span-8">
                <span className="font-mono text-xs uppercase tracking-widest text-amber">
                  {treatment.category} · Optical Precision Care
                </span>
                <h1 className="font-serif text-4xl font-medium leading-tight sm:text-6xl">
                  {treatment.name}
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-ink-inverse/80">
                  {treatment.overview}
                </p>
              </div>
              <div className="rounded-2xl border border-ink-inverse/15 bg-chamber-elevated p-6 lg:col-span-4">
                <p className="font-mono text-xs text-amber">{treatment.duration}</p>
                <p className="mt-1 text-sm text-ink-inverse/80">
                  Recovery: {treatment.recovery}
                </p>
                <p className="mt-2 font-mono text-xs text-ink-inverse/60">
                  {treatment.priceRange}
                </p>
                <Link
                  href={`/book?service=${treatment.slug}`}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-5 py-3 text-sm font-semibold text-chamber hover:opacity-90"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="border-b border-hairline bg-surface py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-indigo"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Eye Care Services
            </Link>
            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-8">
                <span className="inline-block rounded-full bg-subtle px-3 py-1 font-mono text-xs uppercase tracking-wider text-indigo">
                  {treatment.category} Department
                </span>
                <h1 className="font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
                  {treatment.name}
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
                  {treatment.overview}
                </p>
              </div>
              <div className="space-y-3 rounded-2xl border border-hairline bg-canvas p-6 lg:col-span-4">
                <div className="flex items-center justify-between text-xs text-ink-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-amber" /> Visit Length
                  </span>
                  <span className="font-mono text-ink">{treatment.duration}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-ink-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5 text-teal" /> Dilation
                  </span>
                  <span className="font-mono text-ink">
                    {treatment.requiresDilation ? "Required" : "Not Required"}
                  </span>
                </div>
                <Link
                  href={`/book?service=${treatment.slug}`}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo px-5 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Schedule Consultation</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Interactive Anatomy Focus */}
        <section className="pb-14">
          <h2 className="mb-6 font-serif text-3xl font-medium text-ink">
            Anatomical Focus
          </h2>
          <AnatomyExplorer initialId={treatment.anatomyId} />
        </section>

        {/* Care Timeline */}
        <section className="border-t border-hairline py-14">
          <h2 className="mb-8 font-serif text-3xl font-medium text-ink">
            What to Expect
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

        {/* Candidacy + FAQs + Lead Doctor */}
        <section className="grid grid-cols-1 gap-8 border-t border-hairline py-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-hairline bg-surface p-7">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Who Should Consider This Evaluation
              </h2>
              <ul className="mt-4 space-y-3">
                {treatment.candidacy.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-ink-secondary"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface p-7">
              <h2 className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-ink">
                <HelpCircle className="h-5 w-5 text-amber" />
                Frequently Asked Questions
              </h2>
              <div className="mt-5 divide-y divide-hairline">
                {treatment.faqs.map((faq) => (
                  <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="text-sm font-semibold text-ink">
                      {faq.question}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {leadDoc && (
            <div className="lg:col-span-5">
              <div className="sticky top-28 rounded-2xl border border-hairline-strong bg-surface p-7">
                <p className="font-mono text-xs uppercase tracking-widest text-amber">
                  Department Specialist (Demo)
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                  {leadDoc.name}
                </h3>
                <p className="text-sm text-ink-secondary">{leadDoc.title}</p>
                <p className="mt-3 text-xs text-ink-muted">{leadDoc.bio}</p>
                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href={`/doctors/${leadDoc.slug}`}
                    className="inline-flex items-center justify-center rounded-full border border-hairline-strong px-5 py-2.5 text-sm font-medium text-ink hover:border-indigo"
                  >
                    View Specialist Profile
                  </Link>
                  <Link
                    href={`/book?service=${treatment.slug}&doctor=${leadDoc.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
                  >
                    <Calendar className="h-4 w-4" />
                    Book Consultation
                  </Link>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
