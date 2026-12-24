import Link from "next/link";
import { ArrowRight, Clock, Eye } from "lucide-react";
import { TREATMENTS } from "@/lib/clinical-data";

export const metadata = {
  title: "Eye Care Services & Treatments",
  description:
    "Explore all 8 ophthalmology services at Aurea Ocular Institute: Cataract, LASIK, Glaucoma, Retina, Pediatric, Diabetic, Dry Eye, and Comprehensive Exams.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          8 Clinical Departments · Demonstration Catalog
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          Eye Care Specialties &amp; Treatments
        </h1>
        <p className="text-base leading-relaxed text-ink-secondary">
          Select any department below to explore its educational guide,
          anatomical focus, care timeline, FAQs, and consultation booking.
        </p>
      </div>

      <div className="mt-12 divide-y divide-hairline border-y border-hairline">
        {TREATMENTS.map((t, index) => (
          <article
            key={t.slug}
            className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-2">
              <span className="font-mono text-xs text-amber">
                0{index + 1}
              </span>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-ink-muted">
                {t.category}
              </p>
            </div>
            <div className="space-y-2 lg:col-span-6">
              <h2 className="font-serif text-3xl font-medium text-ink">
                <Link href={`/services/${t.slug}`} className="hover:text-indigo">
                  {t.name}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {t.summary}
              </p>
              <div className="flex flex-wrap gap-4 pt-1 font-mono text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-amber" />
                  {t.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-3.5 w-3.5 text-teal" />
                  {t.requiresDilation ? "Dilation Required" : "No Dilation Needed"}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <p className="font-mono text-xs text-ink-muted">{t.priceRange}</p>
              <Link
                href={`/services/${t.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
              >
                <span>Explore Treatment</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
