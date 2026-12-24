import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/clinical-data";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function KnowledgePreviewSection() {
  return (
    <section
      aria-labelledby="knowledge-heading"
      className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber">
              Eye Health Knowledge Center
            </p>
            <h2
              id="knowledge-heading"
              className="mt-2 font-serif text-4xl font-medium text-ink"
            >
              Medically reviewed clinical guides.
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo hover:underline"
          >
            <span>Read the Journal</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {JOURNAL_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href="/journal"
              className="group grid grid-cols-1 gap-3 py-6 transition-colors hover:bg-surface/70 sm:px-4 lg:grid-cols-12 lg:items-center"
            >
              <div className="flex items-center gap-3 font-mono text-xs text-ink-muted lg:col-span-3">
                <span className="text-amber">{article.category}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {article.readTime}
                </span>
              </div>
              <div className="lg:col-span-7">
                <h3 className="font-serif text-2xl font-medium text-ink group-hover:text-indigo">
                  {article.title}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Reviewed by {article.author}
                </p>
              </div>
              <div className="lg:col-span-2 lg:text-right">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo">
                  Read <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
