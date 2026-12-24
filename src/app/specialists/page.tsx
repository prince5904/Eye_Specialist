import Link from "next/link";
import { ArrowRight, Calendar, Globe } from "lucide-react";
import { SPECIALISTS } from "@/lib/clinical-data";

export const metadata = {
  title: "Specialists",
  description:
    "Meet the fellowship-trained ophthalmologists and micro-surgeons of Aurea Ocular Institute.",
};

export default function SpecialistsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Clinical Leadership
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          Fellowship-Trained Ophthalmologists
        </h1>
        <p className="text-base leading-relaxed text-ink-secondary">
          Our surgeons lead specialized departments across refractive laser
          correction, cataract IOL architecture, vitreoretinal micro-surgery,
          and glaucoma preservation.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {SPECIALISTS.map((doc) => (
          <article
            key={doc.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface sm:flex-row"
          >
            <div
              className={`flex aspect-[4/3] sm:aspect-auto sm:w-44 shrink-0 flex-col justify-between bg-gradient-to-br ${doc.accentHue} p-5 text-ink-inverse`}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest opacity-80">
                {doc.yearsExp} Yrs Exp
              </span>
              <span className="font-serif text-5xl font-light opacity-35">
                {doc.initials}
              </span>
              <span className="font-mono text-[11px]">{doc.proceduresCount}</span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div className="space-y-2">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  <Link href={`/specialists/${doc.slug}`} className="hover:text-indigo">
                    {doc.name}
                  </Link>
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo">
                  {doc.title}
                </p>
                <p className="text-sm text-ink-secondary">{doc.bio}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {doc.subSpecialties.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                  <Globe className="h-3.5 w-3.5" />
                  {doc.languages.join(", ")}
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/specialists/${doc.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo hover:underline"
                  >
                    Profile <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/book?doctor=${doc.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-indigo px-3.5 py-1.5 text-xs font-medium text-ink-inverse hover:bg-indigo-hover"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Book
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
